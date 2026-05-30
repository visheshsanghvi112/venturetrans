import type { ComponentType } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Banknote, Briefcase, ChevronRight, Globe2, Layers, Search, TrendingUp } from 'lucide-react';
import SplitText from '../../../components/SplitText';

const serviceData: Record<string, {
  title: string;
  tagline: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  highlights: string[];
  cta: string;
}> = {
  'merger-acquisitions-buyer': {
    title: 'Merger & Acquisitions - Buyer',
    tagline: 'Strategic acquisitions for market dominance',
    description: 'Find and acquire the right technology companies to accelerate growth and expand capability.',
    icon: Search,
    highlights: ['Target discovery', 'Valuation support', 'Deal execution'],
    cta: 'Start a buy-side mandate',
  },
  'merger-acquisitions-seller': {
    title: 'Merger & Acquisitions - Seller',
    tagline: 'Maximize enterprise value on exit',
    description: 'Position the company for a cleaner process and better outcomes with strategic buyers.',
    icon: Briefcase,
    highlights: ['Exit readiness', 'Buyer outreach', 'Negotiation support'],
    cta: 'Prepare the exit',
  },
  'growth-advisory': {
    title: 'Growth Advisory',
    tagline: 'Blueprint for 10x operational scale',
    description: 'Tighten go-to-market, operations, and ecosystem leverage so the business can scale cleanly.',
    icon: TrendingUp,
    highlights: ['Go-to-market', 'Operating model', 'Scale systems'],
    cta: 'Build a growth plan',
  },
  'gcc-setup': {
    title: 'Global Capability Center',
    tagline: 'A high-performance delivery engine in India',
    description: 'Design and launch a GCC with the right talent, compliance, and operating model.',
    icon: Globe2,
    highlights: ['Entity setup', 'Talent design', 'Compliance'],
    cta: 'Design the GCC',
  },
  'fundraising-ipo': {
    title: 'Fundraising & IPO Advisory',
    tagline: 'Capital for the next phase of innovation',
    description: 'Prepare the story, metrics, and materials needed to speak to capital markets with confidence.',
    icon: Banknote,
    highlights: ['Narrative', 'Investor readiness', 'Process management'],
    cta: 'Prepare for capital',
  },
  'technology': {
    title: 'Technology Enablement',
    tagline: 'Modern stack for competitive delivery',
    description: 'Build a technical foundation that supports scale, quality, and speed across the delivery organization.',
    icon: Layers,
    highlights: ['Architecture design', 'Platform selection', 'DevOps setup'],
    cta: 'Modernize the stack',
  },
  'ecosystem': {
    title: 'Ecosystem & Alliances',
    tagline: 'Strategic partnerships that unlock growth',
    description: 'Connect with hyperscalers, technology partners, and alliance networks to expand market reach.',
    icon: Globe2,
    highlights: ['Partner strategy', 'Alliance management', 'Co-sell programs'],
    cta: 'Build partnerships',
  },
  'staff-augmentation': {
    title: 'Staff Augmentation',
    tagline: 'Vetted talent when you need it',
    description: 'Access pre-screened engineers and specialists to scale delivery capacity without long-term overhead.',
    icon: Briefcase,
    highlights: ['Rapid deployment', 'Quality vetting', 'Flexible engagement'],
    cta: 'Scale the team',
  },
};

export async function generateStaticParams() {
  return [
    { slug: 'merger-acquisitions-buyer' },
    { slug: 'merger-acquisitions-seller' },
    { slug: 'growth-advisory' },
    { slug: 'gcc-setup' },
    { slug: 'fundraising-ipo' },
  ];
}

type PageProps = { params: Promise<{ slug: string }> };

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const service = serviceData[slug];

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <div className="pt-24 min-h-screen bg-brand-primary text-foreground">
      <section className="py-24 md:py-32 border-b border-border-light bg-brand-secondary/60">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-wider text-accent mb-4">Solutions</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-tight max-w-4xl">
              <SplitText text={service.title} />
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed font-normal">{service.tagline}</p>
          </div>
          <div className="lg:col-span-4">
            <div className="glass-panel p-8 flex items-start gap-5">
              <Icon className="h-10 w-10 text-accent shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-accent mb-2">Why this matters</p>
                <p className="text-muted-foreground leading-relaxed text-sm font-normal">{service.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 glass-panel p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">A focused advisory path for high-stakes decisions.</h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-sm font-normal">
              The service combines strategic analysis, process design, and hands-on execution support. It is built to reduce friction and improve outcome quality.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {service.highlights.map((item) => (
                <div key={item} className="rounded-2xl border border-border-light bg-brand-primary p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent mb-2">Priority</p>
                  <p className="font-semibold text-foreground text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 glass-panel p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-wider text-accent mb-4">Action</p>
            <h2 className="text-2xl font-bold text-foreground mb-4">Start with a conversation.</h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-sm font-normal">
              We can pressure-test the mandate, define the shortest path to value, and agree on the operating model.
            </p>
            <Link href="/contact-us" className="btn-brand">
              Talk to us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-16">
          <h3 className="text-xl font-bold uppercase tracking-wider mb-6 text-foreground">Related mandates</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(serviceData)
              .filter(([key]) => key !== slug)
              .slice(0, 3)
              .map(([key, related]) => (
                <Link key={key} href={`/solutions/${key}`} className="glass-panel p-6 hover:border-accent/30 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-accent mb-3">Related</p>
                    <h3 className="text-xl font-bold text-foreground mb-3">{related.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm font-normal mb-6">{related.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-wider">
                    Explore <ChevronRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
