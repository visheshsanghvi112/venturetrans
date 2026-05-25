/**
 * AI Router — shared intelligent LLM client for Trans-Venture
 *
 * Philosophy: the user ALWAYS gets a response. Every model is always tried.
 * Cooldowns only affect ordering — cooled-down models go to the back of the
 * queue, they are never removed from it. If the first 3 models are rate-limited
 * we still try them again after the preferred ones, because a 429 from 5 minutes
 * ago might not be a 429 right now.
 *
 * Full fallback chain (5 models, 2 providers):
 *
 *   GEMINI (free, Google AI Studio key):
 *     1. gemini-2.5-flash-lite  — default for short queries  (<2k tokens)
 *     2. gemini-2.5-flash       — medium queries             (2k–6k tokens)
 *     3. gemini-3.5-flash       — long / complex queries     (>6k tokens)
 *
 *   MISTRAL (free tier, separate key):
 *     4. mistral-small-latest   — fast fallback
 *     5. mistral-large-latest   — most capable, last resort
 *
 * Starting model is chosen by estimated token count. The chain always runs
 * from the chosen start model → end, then wraps back through any skipped
 * models so nothing is ever permanently excluded from a single request.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIRouterOptions {
  /** Rough token estimate — used to pick starting model. Auto-calculated if omitted. */
  estimatedTokens?: number;
  /** Max tokens in the response */
  maxTokens?: number;
  /** Temperature 0–1 */
  temperature?: number;
  /** Force a specific starting model (skips auto-routing) */
  forceModel?: ModelId;
}

export interface AIRouterResult {
  text: string;
  model: ModelId;
  attempts: number;
}

// ─── Model registry ───────────────────────────────────────────────────────────

export type ModelId =
  | 'gemini-2.5-flash-lite'
  | 'gemini-2.5-flash'
  | 'gemini-3.5-flash'
  | 'mistral-small-latest'
  | 'mistral-large-latest';

type Provider = 'gemini' | 'mistral';

interface ModelDef {
  id: ModelId;
  provider: Provider;
  maxOutput: number;
}

// Ordered from cheapest/fastest to most capable
const MODEL_CHAIN: ModelDef[] = [
  { id: 'gemini-2.5-flash-lite', provider: 'gemini',  maxOutput: 8192 },
  { id: 'gemini-2.5-flash',      provider: 'gemini',  maxOutput: 8192 },
  { id: 'gemini-3.5-flash',      provider: 'gemini',  maxOutput: 8192 },
  { id: 'mistral-small-latest',  provider: 'mistral', maxOutput: 4096 },
  { id: 'mistral-large-latest',  provider: 'mistral', maxOutput: 4096 },
];

// ─── Soft cooldown tracker ────────────────────────────────────────────────────
// Cooldowns only push a model to the back of the queue for THIS request.
// They never permanently remove a model from the chain.

interface CooldownEntry {
  until: number;
  failCount: number; // how many times it's failed recently
}

const cooldowns = new Map<ModelId, CooldownEntry>();

const COOLDOWN_MS = {
  quota:     5 * 60 * 1000, // 5 min for 429/quota
  transient: 30 * 1000,     // 30s for 5xx/timeout
};

function getCooldownScore(modelId: ModelId): number {
  // Returns 0 if not on cooldown (preferred), positive number if cooling down
  // Higher = more recently failed = pushed further back
  const entry = cooldowns.get(modelId);
  if (!entry) return 0;
  const remaining = entry.until - Date.now();
  if (remaining <= 0) {
    cooldowns.delete(modelId);
    return 0;
  }
  return remaining;
}

function recordFailure(modelId: ModelId, type: 'quota' | 'transient') {
  const existing = cooldowns.get(modelId);
  const failCount = (existing?.failCount ?? 0) + 1;
  const duration = COOLDOWN_MS[type];
  cooldowns.set(modelId, { until: Date.now() + duration, failCount });
  console.warn(`[AI Router] ${modelId} soft-cooldown ${duration / 1000}s (fail #${failCount})`);
}

// ─── Build ordered chain for this request ────────────────────────────────────

function pickStartingIndex(estimatedTokens: number): number {
  if (estimatedTokens > 6000) return 2; // gemini-3.5-flash
  if (estimatedTokens > 2000) return 1; // gemini-2.5-flash
  return 0;                              // gemini-2.5-flash-lite (default)
}

/**
 * Build the attempt order for this request:
 * - Start at the model appropriate for the token count
 * - Models NOT on cooldown come first (in chain order)
 * - Models ON cooldown come after (sorted by least-recently-failed first)
 * - This guarantees every model is tried exactly once per request
 */
function buildAttemptOrder(estimatedTokens: number, forceModel?: ModelId): ModelDef[] {
  let startIdx = pickStartingIndex(estimatedTokens);

  if (forceModel) {
    const idx = MODEL_CHAIN.findIndex(m => m.id === forceModel);
    if (idx !== -1) startIdx = idx;
  }

  // Split into: preferred (start → end) and skipped (0 → start-1)
  const preferred = MODEL_CHAIN.slice(startIdx);
  const skipped   = MODEL_CHAIN.slice(0, startIdx);

  // Within each group, sort: healthy first, then by cooldown score ascending
  const sort = (a: ModelDef, b: ModelDef) =>
    getCooldownScore(a.id) - getCooldownScore(b.id);

  return [...preferred.sort(sort), ...skipped.sort(sort)];
}

// ─── Error classification ─────────────────────────────────────────────────────

function classifyError(err: unknown): 'quota' | 'transient' | 'fatal' {
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();

  if (
    msg.includes('429') || msg.includes('quota') || msg.includes('rate limit') ||
    msg.includes('resource_exhausted') || msg.includes('too many requests') ||
    msg.includes('limit: 0') || msg.includes('exceeded')
  ) return 'quota';

  if (
    msg.includes('503') || msg.includes('500') || msg.includes('502') ||
    msg.includes('timeout') || msg.includes('unavailable') ||
    msg.includes('econnreset') || msg.includes('econnrefused') ||
    msg.includes('network') || msg.includes('aborted')
  ) return 'transient';

  // 400 bad request, 401 auth, invalid model — these won't be fixed by retrying
  // BUT we still try other models because the issue might be model-specific
  // (e.g. a model that doesn't support a certain parameter)
  if (msg.includes('401') || msg.includes('unauthorized') || msg.includes('invalid api key')) {
    return 'fatal'; // auth errors — no point trying same provider again
  }

  return 'transient'; // default: assume retryable, try next model
}

// ─── Provider callers ─────────────────────────────────────────────────────────

async function callGemini(
  modelId: ModelId,
  messages: AIMessage[],
  maxTokens: number,
  temperature: number,
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY not configured — skipping Gemini');

  const systemMsg = messages.find(m => m.role === 'system');
  const chatMessages = messages.filter(m => m.role !== 'system');

  const contents = chatMessages.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const body: Record<string, unknown> = {
    contents,
    generationConfig: { maxOutputTokens: maxTokens, temperature },
  };
  if (systemMsg) {
    body.systemInstruction = { parts: [{ text: systemMsg.content }] };
  }

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(25_000),
    }
  );

  const data = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(data.error ?? data));

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned empty response');
  return text;
}

async function callMistral(
  modelId: ModelId,
  messages: AIMessage[],
  maxTokens: number,
  temperature: number,
): Promise<string> {
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) throw new Error('MISTRAL_API_KEY not configured — skipping Mistral');

  const res = await fetch('https://api.mistral.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model: modelId, messages, max_tokens: maxTokens, temperature }),
    signal: AbortSignal.timeout(25_000),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? data.error?.message ?? `Mistral ${res.status}`);

  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error('Mistral returned empty response');
  return text;
}

// ─── Main router ──────────────────────────────────────────────────────────────

/**
 * Route an AI request through the full fallback chain.
 * GUARANTEES a response as long as at least one model/key is working.
 * Never throws unless every single model in the chain has failed on this request.
 */
export async function routeAI(
  messages: AIMessage[],
  options: AIRouterOptions = {},
): Promise<AIRouterResult> {
  const {
    estimatedTokens = estimateTokens(messages),
    maxTokens = 1024,
    temperature = 0.6,
    forceModel,
  } = options;

  const attemptOrder = buildAttemptOrder(estimatedTokens, forceModel);
  const errors: string[] = [];
  let attempts = 0;

  for (const modelDef of attemptOrder) {
    attempts++;
    const { id: modelId, provider, maxOutput } = modelDef;

    try {
      console.log(`[AI Router] Attempt ${attempts}/${attemptOrder.length}: ${modelId} (~${estimatedTokens} tokens)`);

      const text = provider === 'gemini'
        ? await callGemini(modelId, messages, Math.min(maxTokens, maxOutput), temperature)
        : await callMistral(modelId, messages, Math.min(maxTokens, maxOutput), temperature);

      // Success — clear any cooldown for this model
      cooldowns.delete(modelId);
      console.log(`[AI Router] ✓ ${modelId} succeeded (attempt ${attempts})`);
      return { text, model: modelId, attempts };

    } catch (err) {
      const errMsg = err instanceof Error ? err.message.slice(0, 150) : String(err);
      const errType = classifyError(err);
      errors.push(`${modelId}: ${errMsg}`);

      console.warn(`[AI Router] ✗ ${modelId} failed [${errType}]: ${errMsg.slice(0, 80)}`);

      if (errType === 'fatal') {
        // Auth failure — skip all models from the same provider
        // (other provider might still work)
        console.warn(`[AI Router] Fatal error on ${provider}, skipping remaining ${provider} models`);
        // Mark all same-provider models as cooled down so they sort to the back
        for (const m of MODEL_CHAIN) {
          if (m.provider === provider) recordFailure(m.id, 'transient');
        }
      } else {
        recordFailure(modelId, errType === 'quota' ? 'quota' : 'transient');
      }

      // Always continue to next model — never give up mid-chain
      continue;
    }
  }

  // Every single model failed — this should be extremely rare
  const summary = errors.join(' | ');
  console.error(`[AI Router] All ${attempts} models failed: ${summary}`);
  throw new Error(`All AI models unavailable. Please try again in a moment.`);
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Rough token estimate: ~4 chars per token */
export function estimateTokens(messages: AIMessage[]): number {
  return messages.reduce((sum, m) => sum + Math.ceil(m.content.length / 4), 0);
}

/** Expose cooldown state for debugging / health endpoint */
export function getCooldownStatus(): Record<string, { until: string; failCount: number }> {
  const out: Record<string, { until: string; failCount: number }> = {};
  for (const [id, entry] of cooldowns) {
    if (Date.now() < entry.until) {
      out[id] = { until: new Date(entry.until).toISOString(), failCount: entry.failCount };
    }
  }
  return out;
}
