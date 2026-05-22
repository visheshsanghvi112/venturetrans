"use client";

import { motion } from 'motion/react';
import Link from 'next/link';
import { Briefcase, Globe2, Search, TrendingUp, Banknote, ChevronRight } from 'lucide-react';
import SplitText from '../components/SplitText';

const offers = [
  { title: 'M&A Advisory', slug: 'merger-acquisitions-seller', desc: 'Sell-side and buy-side support for technology firms.', icon: Briefcase },
  { title: 'Growth Advisory', slug: 'growth-advisory', desc: 'Market expansion, GTM clarity, and operating leverage.', icon: TrendingUp },
  { title: 'GCC Buildout', slug: 'gcc-setup', desc: 'Global capability center strategy and delivery design.', icon: Globe2 },
  { title: 'Capital Support', slug: 'fundraising-ipo', desc: 'Funding readiness and investor narratives.', icon: Banknote },
  { title: 'Buyer Mapping', slug: 'merger-acquisitions-buyer', desc: 'Target discovery and strategic fit analysis.', icon: Search },
];

export default function WhatWeDoPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-primary text-foreground">
      <section className="py-24 md:py-32 border-b border-border-light bg-brand-secondary/60 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent-secondary/10" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs font-bold uppercase tracking-wider text-accent mb-4">Capabilities</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-tight max-w-4xl">
              <SplitText text="Strategy, execution, and scale." />
            </h1>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
              A compact operating model for founders who want sharper positioning and better outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {offers.map((offer) => (
            <motion.div key={offer.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <Link href={`/solutions/${offer.slug}`} className="glass-panel block h-full p-8 md:p-10 hover:border-accent/30 transition-all duration-300">
                <offer.icon className="h-10 w-10 text-accent mb-6" />
                <h2 className="text-2xl font-bold text-foreground mb-2">{offer.title}</h2>
                <p className="text-muted-foreground leading-relaxed text-sm font-normal mb-6">{offer.desc}</p>
                <span className="inline-flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-wider">
                  Learn more <ChevronRight className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}