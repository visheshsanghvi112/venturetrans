"use client";

import { motion } from 'motion/react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Handshake, ChartLineUp, Buildings, CurrencyDollar } from '@phosphor-icons/react';
import { IconRadar } from '@tabler/icons-react';
import { PageHeader } from '../components/PageHeader';
import MethodologySection from '../components/MethodologySection';

const offers = [
  { title: 'M&A Advisory',    slug: 'merger-acquisitions-seller', desc: 'Sell-side and buy-side support for technology firms.',       Icon: Handshake },
  { title: 'Growth Advisory', slug: 'growth-advisory',            desc: 'Market expansion, GTM clarity, and operating leverage.',    Icon: ChartLineUp },
  { title: 'GCC Buildout',    slug: 'gcc-setup',                  desc: 'Global capability center strategy and delivery design.',    Icon: Buildings },
  { title: 'Capital Support', slug: 'fundraising-ipo',            desc: 'Funding readiness and investor narratives.',                Icon: CurrencyDollar },
  { title: 'Buyer Mapping',   slug: 'merger-acquisitions-buyer',  desc: 'Target discovery and strategic fit analysis.',              Icon: IconRadar },
];

export default function WhatWeDoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHeader
        category="Capabilities"
        title="Strategy, execution, and scale."
        description="A compact operating model for founders who want sharper positioning and better outcomes."
      />

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {offers.map((offer) => (
            <motion.div key={offer.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <Link href={`/solutions/${offer.slug}`} className="glass-panel block h-full p-8 md:p-10 hover:border-accent/30 transition-all duration-300">
                <offer.Icon weight="duotone" className="h-10 w-10 text-accent mb-6" />
                <h2 className="text-2xl font-bold text-foreground mb-2">{offer.title}</h2>
                <p className="text-muted-foreground leading-relaxed text-sm mb-6">{offer.desc}</p>
                <span className="inline-flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-wider">
                  Learn more <ChevronRight className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Methodology Section */}
      <MethodologySection />
    </div>
  );
}