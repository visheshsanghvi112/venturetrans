// Simple contact form handler
// In production, replace this with a real email service (Resend, SendGrid, etc.)
// by setting CONTACT_EMAIL and an email provider API key in your environment.

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 3;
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

export async function POST(req: Request) {
  try {
    const forwarded = req.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown';

    if (!checkRateLimit(ip)) {
      return Response.json(
        { error: 'Too many requests. Please wait before submitting again.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { name, email, company, service, message } = body;

    // Basic validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return Response.json({ error: 'Valid name is required.' }, { status: 400 });
    }
    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: 'Valid email is required.' }, { status: 400 });
    }
    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      return Response.json({ error: 'Message must be at least 10 characters.' }, { status: 400 });
    }

    // Log the inquiry server-side (replace with real email sending in production)
    // e.g. using Resend: https://resend.com/docs/send-with-nextjs
    console.info('[Contact Form]', {
      name: name.trim(),
      email: email.trim(),
      company: company?.trim() || 'N/A',
      service: service || 'Not specified',
      messageLength: message.trim().length,
      timestamp: new Date().toISOString(),
    });

    // TODO: Integrate email provider here
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'noreply@trans-venture.in',
    //   to: 'alliance@trans-venture.in',
    //   subject: `New inquiry from ${name}`,
    //   html: `<p><b>Name:</b> ${name}</p><p><b>Email:</b> ${email}</p>...`,
    // });

    return Response.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return Response.json({ error: message }, { status: 500 });
  }
}
