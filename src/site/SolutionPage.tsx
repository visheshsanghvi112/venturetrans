import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowRight, Banknote, Briefcase, ChevronRight, Globe2, Search, TrendingUp } from 'lucide-react';


const serviceData: Record<string, {
  title: string;
  tagline: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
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
};

export default function SolutionPage() {
  const { slug } = useParams<{ slug: string }>();

  // If no slug or invalid slug, redirect to Home
  if (!slug || !serviceData[slug]) {
    return <Navigate to="/" replace />;
  }

  const service = serviceData[slug];
  const Icon = service.icon;

  return (
    <>

      <section className="py-20 md:py-28 border-b border-border bg-secondary/40">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-6">Solutions</p>
            <h1 className="text-5xl md:text-7xl font-extrabold uppercase tracking-tighter leading-[0.9] max-w-4xl">{service.title}</h1>
            <p className="mt-6 text-lg md:text-2xl text-muted-foreground max-w-3xl leading-relaxed">{service.tagline}</p>
          </div>
          <div className="lg:col-span-4">
            <div className="glass-panel p-8 flex items-center gap-5">
              <Icon className="h-12 w-12 text-accent shrink-0" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-2">Why this matters</p>
                <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* M&A Types Infographic - Only for M&A pages */}
      {(slug === 'merger-acquisitions-buyer' || slug === 'merger-acquisitions-seller') && (
        <section className="py-16 md:py-20 bg-brand-secondary border-b border-border">
          <div className="max-w-[1500px] mx-auto px-6 md:px-12">
            <div className="text-center mb-10">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-4">Transaction Models</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Types of Mergers & Acquisitions</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Choose the right path to achieve your strategic goals. Every M&A structure serves a unique purpose.
              </p>
            </div>
            <div className="glass-panel p-6 md:p-10 rounded-3xl overflow-hidden">
              <img 
                src="/images/ma-types.png" 
                alt="Types of Mergers and Acquisitions" 
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </section>
      )}

      <section className="py-20 md:py-28">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 glass-panel p-8 md:p-10">
            <h2 className="text-2xl md:text-4xl font-bold mb-6">A focused advisory path for high-stakes decisions.</h2>
            <p className="text-muted-foreground leading-relaxed mb-8 font-light">
              The service combines strategic analysis, process design, and hands-on execution support. It is built to reduce friction and improve outcome quality.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {service.highlights.map((item) => (
                <div key={item} className="rounded-2xl border border-border bg-brand-primary p-5">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-2">Priority</p>
                  <p className="font-semibold text-foreground">{item}</p>
                </div>
              ))}
            </div>

            {/* M&A Process Visual - Only for M&A pages */}
            {(slug === 'merger-acquisitions-buyer' || slug === 'merger-acquisitions-seller') && (
              <div className="mt-10 rounded-2xl border border-border bg-secondary/30 p-6 overflow-hidden">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-4">Our Process</p>
                <img 
                  src="/images/ma-process.png" 
                  alt="M&A Advisory Process" 
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-4 glass-panel p-8 md:p-10">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-4">Action</p>
            <h2 className="text-2xl font-bold mb-4">Start with a scoped conversation.</h2>
            <p className="text-muted-foreground leading-relaxed mb-8 font-light text-sm">
              We can pressure-test the mandate, define the shortest path to value, and agree on the operating model.
            </p>
            <Link to="/contact-us" className="btn-brand text-xs font-black uppercase tracking-[0.2em] hover:scale-105 transition-transform">
              Talk to us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Related Solutions */}
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 mt-16">
          <h3 className="text-xl font-bold uppercase tracking-wider mb-6 text-foreground">Related mandates</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(serviceData)
              .filter(([key]) => key !== slug)
              .slice(0, 3)
              .map(([key, related]) => (
                <Link key={key} to={`/solutions/${key}`} className="glass-panel p-6 hover:border-accent/40 transition-all group flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-3">Related</p>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{related.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm font-light mb-6">{related.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-[0.2em]">
                    Explore <ChevronRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

    </>
  );
}
