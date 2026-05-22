import { GoogleGenAI } from '@google/genai';

let ai: GoogleGenAI | null = null;

function getAI() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set');
    }

    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  return ai;
}

export async function POST(req: Request) {
  try {
    const { pitch } = await req.json();

    if (!pitch) {
      return Response.json({ error: 'Pitch is required' }, { status: 400 });
    }

    const response = await getAI().models.generateContent({
      model: 'gemini-2.0-flash',
      contents: `
        You are a senior Transformation Architect at Trans-Venture, a leading M&A and Growth Advisory firm for IT/Tech services.
        Review the following business pitch or growth strategy and provide professional, strategic feedback focused on "10x Growth Impact".
        Break it down into:
        1. Acquisition/M&A Potential
        2. Scalability to Global Markets (GCC/Global Expansion)
        3. 10x Impact Readiness Score (1-10)
        4. Strategic advice for the founder to become "Shock Proof".

        Pitch: "${pitch}"
      `,
    });

    return Response.json({ feedback: response.text });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return Response.json({ error: message }, { status: 500 });
  }
}