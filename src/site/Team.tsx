"use client";

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Users2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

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

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHeader
        category="Leadership & Advisory"
        title="Meet the architects of growth"
        description="A collective of seasoned operators, investors, and advisors with deep expertise across M&A, capital markets, technology, and global expansion."
      />

      {/* Team Grid */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 overflow-visible">
            {team.map((member, idx) => {
              return (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{
                    scale: 1.04,
                    y: -8,
                    zIndex: 10,
                    boxShadow: '0 32px 80px -8px rgba(0,0,0,0.28)',
                  }}
                  style={{ position: 'relative', zIndex: 1 }}
                  className="glass-panel overflow-hidden p-0 flex flex-col group cursor-default will-change-transform"
                >
                  {/* Image */}
                  <div className="relative h-80 w-full overflow-hidden bg-secondary/30 shrink-0">
                    <motion.img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${member.name}&backgroundColor=091024&textColor=00e0d3`;
                      }}
                    />
                    {/* Gradient overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    {/* Role pill */}
                    <motion.div
                      className="absolute bottom-3 left-4 right-4"
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.05 }}
                    >
                      <span className="inline-block bg-background/90 backdrop-blur-sm border border-border/60 text-[10px] font-mono font-bold uppercase tracking-wider text-accent px-3 py-1.5 rounded-full">
                        {member.role}
                      </span>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col gap-2 flex-1">
                    <h2 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                      {member.name}
                    </h2>
                    <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-accent/80 mb-1">
                      {member.role}
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {member.bio}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="glass-panel p-10 md:p-14 text-center relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-wider text-accent mb-4">Ready to work together?</p>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Let's build something exceptional</h2>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
                Whether you're looking to scale, exit, or raise capital — our team brings the expertise and network to make it happen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/contact-us" className="btn-brand text-sm">
                  Start a conversation <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/what-we-do" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-sm transition-all">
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