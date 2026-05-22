"use client";

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Users2 } from 'lucide-react';
import SplitText from '../components/SplitText';

const team = [
  {
    name: "Mr. SP Jain",
    role: "Founder & Managing Director",
    bio: "First-generation entrepreneur who scaled Trimax IT to 5,000+ employees. Specializes in corporate advocacy, JVs, and turnaround restructuring.",
    image: "/images/team-1.png"
  },
  {
    name: "Mr. M A Khan",
    role: "Partner - IT & Cyber Security",
    bio: "Former MD & CEO of IDBI Intech and CISO of IDBI Bank. Over 39 years building and securing digital footprints in BFSI.",
    image: "/images/ma-khan.png"
  },
  {
    name: "Mr. Sanjeev Bafna",
    role: "Partner - Finance, Strategy & M&A",
    bio: "CA & CS with 36+ years leading financial operations and demergers for industrial groups like Tata and Adani.",
    image: "/images/sanjeev-bafna.png"
  },
  {
    name: "Mr. Roshan Thapa",
    role: "Partner - Growth Capital & Angel Network",
    bio: "Active Angel Investor in SaaS and Healthcare portfolios. Former Sakal Money founder with 18+ years in investment banking.",
    image: "/images/roshan-thapa.png"
  },
  {
    name: "Mr. Rajesh Gohar",
    role: "Partner - Market Access & PR",
    bio: "Seasoned BD director with 29+ years. Founder of Ambitions Consulting, facilitating high-end executive networking and PR.",
    image: "/images/team-5.png"
  },
  {
    name: "Mr. Pratik Madrecha",
    role: "Advisor - ESG & Ratings",
    bio: "Sustainability professional and former EY lead consultant. Expert in ESG reporting frameworks, carbon accounting, and compliance.",
    image: "/images/pratik-madrecha.png"
  }
];

const stats = [
  { label: "Combined Experience", value: "200+", unit: "Years" },
  { label: "Successful Exits", value: "50+", unit: "Deals" },
  { label: "Capital Raised", value: "$500M+", unit: "Portfolio" },
  { label: "GCC Seats Scaled", value: "5,000+", unit: "Professionals" }
];

export default function TeamPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-primary text-foreground">
      {/* Hero Section */}
      <section className="py-24 md:py-32 border-b border-border-light bg-gradient-to-br from-brand-secondary via-brand-primary to-brand-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(179,145,100,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(179,145,100,0.05),transparent_50%)]" />
        
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-muted-foreground mb-6">
              <Users2 className="h-4 w-4 text-accent" />
              Leadership & Advisory
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-tight mb-6">
              <SplitText text="Meet the architects of growth" />
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
              A collective of seasoned operators, investors, and advisors with deep expertise across M&A, capital markets, technology, and global expansion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">Our Team</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Experienced advisors driving results</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Each partner brings decades of hands-on experience in their domain, ensuring you get strategic guidance backed by real execution.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {team.map((member, idx) => {
              return (
                <motion.article 
                  key={member.name} 
                  initial={{ opacity: 0, y: 20 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel overflow-hidden p-0 flex flex-col justify-between hover:border-accent/40 transition-all duration-500 group"
                >
                  <div>
                    <div className="relative h-96 w-full overflow-hidden bg-secondary/30">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                        onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${member.name}&backgroundColor=091024&textColor=00e0d3`; }}
                      />
                    </div>
                    <div className="p-6">
                      <h2 className="text-2xl font-bold text-foreground mb-1 group-hover:text-accent transition-colors">{member.name}</h2>
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-4">{member.role}</p>
                      <p className="text-muted-foreground leading-relaxed text-sm font-normal">{member.bio}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border bg-brand-secondary/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-panel p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5" />
            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">Ready to work together?</p>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Let's build something exceptional</h2>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
                Whether you're looking to scale, exit, or raise capital — our team brings the expertise and network to make it happen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/contact-us" className="btn-brand text-sm">
                  Start a conversation <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/what-we-do" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-secondary/60 hover:bg-secondary text-foreground font-semibold text-sm transition-all">
                  Explore our services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}