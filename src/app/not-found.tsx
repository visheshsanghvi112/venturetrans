import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-background text-foreground">
      <div className="max-w-xl text-center space-y-6">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Page not found</p>
        <h1 className="text-4xl md:text-6xl font-bold font-display uppercase tracking-tighter leading-tight">
          The route you requested does not exist.
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Return to the homepage or explore the services menu to continue.
        </p>
        <div>
          <Link href="/" className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-black uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:scale-[1.02]">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}