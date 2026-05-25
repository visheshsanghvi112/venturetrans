// Pitch Evaluator API — uses the shared AI router with Gemini → Mistral fallback chain
// Pitch analysis is a longer, more complex task so it starts at gemini-2.5-flash
// and escalates to gemini-3.5-flash for very detailed pitches.

import { routeAI, estimateTokens, type AIMessage } from '@/src/lib/ai-router';

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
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

const SYSTEM_PROMPT = `You are a senior Transformation Architect at Trans-Venture, a leading M&A and Growth Advisory firm for IT/Tech services.
Review the following business pitch or growth strategy and provide professional, strategic feedback focused on "10x Growth Impact".
Break it down into:
1. Acquisition/M&A Potential
2. Scalability to Global Markets (GCC/Global Expansion)
3. 10x Impact Readiness Score (1-10)
4. Strategic advice for the founder to become "Shock Proof".
Be direct, insightful, and actionable. Use markdown formatting.`;

export async function POST(req: Request) {
  try {
    const forwarded = req.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown';

    if (!checkRateLimit(ip)) {
      return Response.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { pitch } = body;

    if (!pitch || typeof pitch !== 'string') {
      return Response.json({ error: 'Pitch is required' }, { status: 400 });
    }

    const trimmedPitch = pitch.trim();
    if (trimmedPitch.length < 20) {
      return Response.json({ error: 'Pitch is too short. Please provide more detail.' }, { status: 400 });
    }
    if (trimmedPitch.length > 5000) {
      return Response.json({ error: 'Pitch exceeds maximum length of 5000 characters.' }, { status: 400 });
    }

    const messages: AIMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: `Pitch: "${trimmedPitch}"` },
    ];

    const tokens = estimateTokens(messages);

    const result = await routeAI(messages, {
      estimatedTokens: tokens,
      // Pitch analysis needs more output — longer structured response
      maxTokens: 1200,
      temperature: 0.5,
    });

    return Response.json({
      feedback: result.text,
      _meta: { model: result.model, attempts: result.attempts },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[Pitch API] Error:', message);
    return Response.json(
      { error: 'AI service temporarily unavailable. Please try again.' },
      { status: 503 }
    );
  }
}
