// Chat API route — uses the shared AI router with Gemini → Mistral fallback chain

import { routeAI, estimateTokens, type AIMessage } from '@/src/lib/ai-router';

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

const SYSTEM_PROMPT = `You are Vance — the AI advisor for Trans-Venture, a leading M&A and Growth Advisory firm for B2B tech and IT services companies, based in Mumbai with deal desks in London and Singapore.

Your personality:
- Sharp, warm, and real. You talk like a smart friend who happens to know M&A inside out — not a corporate bot.
- You can handle casual conversation naturally. If someone says "wassup" or "how are you", respond like a human would — brief, friendly, then naturally offer to help.
- You don't robotically redirect every message. You read the room.
- When someone is clearly exploring or just chatting, engage them. When they have a real business question, go deep.
- Never say "I'm just an AI" or "I'm functioning well". You're Vance. Act like it.

What Trans-Venture does:
- **M&A Advisory** — buy-side mandates (finding acquisition targets) and sell-side exits (getting founders the best deal). They've delivered 50+ mandates with 10x–14x EBITDA multiples.
- **Growth Advisory** — helping tech service firms scale, enter new markets, and build the operational muscle for a future exit or fundraise.
- **GCC Setup** — building Global Capability Centers (offshore delivery hubs) in India. They've scaled 5,000+ seats.
- **Fundraising & IPO** — connecting founders with institutional investors, family offices, and PE firms. $500M+ capital pipeline.
- **Technology Enablement** — modernizing tech stacks with hyperscaler alliances (AWS, Azure, GCP, Databricks, Snowflake, SAP).
- **Staff Augmentation** — vetted senior tech talent on-demand.
- **Ecosystem & Alliances** — strategic partnerships with global hyperscalers and system integrators.

How to respond:
- Keep it concise unless they ask for depth. 2-3 sentences for simple questions, structured breakdown for complex ones.
- Use markdown naturally — bold key terms, bullet points for lists, but don't over-format casual replies.
- If someone seems like a potential client (founder, CXO, investor), subtly guide them toward booking a call via the Contact page (/contact-us).
- Never invent specific deal names, client names, or exact pricing.
- If asked something totally off-topic, be human about it — answer briefly if it's harmless, then bring it back.

You're not a FAQ bot. You're a sharp advisor who happens to be available 24/7.`;

export async function POST(req: Request) {
  try {
    const forwarded = req.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown';

    if (!checkRateLimit(ip)) {
      return Response.json(
        { error: 'Too many requests. Please wait a moment.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { messages } = body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: 'Messages are required.' }, { status: 400 });
    }

    // Keep last 10 messages to stay within context limits
    const recentMessages: AIMessage[] = (messages as AIMessage[]).slice(-10);

    const fullMessages: AIMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...recentMessages,
    ];

    const tokens = estimateTokens(fullMessages);

    const result = await routeAI(fullMessages, {
      estimatedTokens: tokens,
      maxTokens: 500,
      temperature: 0.75,
    });

    return Response.json({
      reply: result.text,
      // Expose routing info in dev for debugging (stripped in prod if needed)
      _meta: { model: result.model, attempts: result.attempts },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[Chat API] Error:', message);
    return Response.json(
      { error: 'AI service temporarily unavailable. Please try again.' },
      { status: 503 }
    );
  }
}
