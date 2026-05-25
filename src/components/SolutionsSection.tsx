"use client";

import React from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { SpotlightCard } from './SpotlightCard';
import { ChevronRight } from 'lucide-react';
import { Handshake, MagnifyingGlass, ChartLineUp, Buildings, CurrencyDollar, Lightbulb } from '@phosphor-icons/react';
import { IconRadar } from '@tabler/icons-react';

const solutions = [
  {
    title: 'M&A Advisory – Buyer',
    slug: 'merger-acquisitions-buyer',
    description: 'We help you identify, evaluate, and acquire the right IT services or tech companies to accelerate your growth.',
    Icon: IconRadar,
    phosphor: false,
    glow: 'rgba(15, 118, 110, 0.12)',
    iconColor: 'text-accent-secondary',
    bgIcon: 'bg-accent-secondary/10'
  },
  {
    title: 'M&A Advisory – Seller',
    slug: 'merger-acquisitions-seller',
    description: 'Maximize your company value. We guide you through the entire exit process with strategic buyer selection.',
    Icon: Handshake,
    phosphor: true,
    glow: 'rgba(29, 78, 216, 0.12)',
    iconColor: 'text-accent',
    bgIcon: 'bg-accent/10'
  },
  {
    title: 'Growth Advisory',
    slug: 'growth-advisory',
    description: 'Strategic handholding to stabilize and scale your operations for 10x impact and market dominance.',
    Icon: ChartLineUp,
    phosphor: true,
    glow: 'rgba(183, 121, 31, 0.12)',
    iconColor: 'text-accent-tertiary',
    bgIcon: 'bg-accent-tertiary/10'
  },
  {
    title: 'Global Capability Center (GCC)',
    slug: 'gcc-setup',
    description: 'Setup and scale your offshore centers in India with expert regulatory and operational support.',
    Icon: Buildings,
    phosphor: true,
    glow: 'rgba(15, 118, 110, 0.12)',
    iconColor: 'text-accent-secondary',
    bgIcon: 'bg-accent-secondary/10'
  },
  {
    title: 'Fundraising & IPO Advisory',
    slug: 'fundraising-ipo',
    description: 'Access our broad investor network and get expert readiness support for your next funding round or public listing.',
    Icon: CurrencyDollar,
    phosphor: true,
    glow: 'rgba(29, 78, 216, 0.12)',
    iconColor: 'text-accent',
    bgIcon: 'bg-accent/10'
  }
];

export default function SolutionsSection() {
  return (
    <section id="solutions" className="py-20 md:py-32 bg-background border-t border-border relative overflow-hidden">
      {/* Decorative vector sparks */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent-secondary/5 blur-[130px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 md:mb-20 gap-8">
          <div className="max-w-2xl">
            <p className="type-eyebrow mb-4 tracking-[0.3em]">Our Solutions</p>
            <h2 className="type-section mb-6">Driving Success Through Strategic Collaboration</h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
              Our marketplace leverages strategic advisory, technology enablement, and a robust ecosystem to deliver measurable outcomes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {solutions.map((sol, idx) => (
            <motion.div
              key={sol.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="h-full"
            >
              <SpotlightCard glowColor={sol.glow} className="flex flex-col h-full cyber-glow-hover">
                <div className={`${sol.bgIcon} w-14 md:w-20 h-14 md:h-20 rounded-xl flex items-center justify-center mb-8 md:mb-10 transition-all duration-500`}>
                  {sol.phosphor
                    ? <sol.Icon weight="duotone" className={`h-7 md:h-10 w-7 md:w-10 ${sol.iconColor}`} />
                    : <sol.Icon className={`h-7 md:h-10 w-7 md:w-10 ${sol.iconColor}`} />
                  }
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-foreground">{sol.title}</h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8 flex-grow font-light">
                  {sol.description}
                </p>
                <Link href={`/solutions/${sol.slug}`} className="flex items-center gap-2 text-foreground font-bold text-xs md:text-sm tracking-tight uppercase group-hover:gap-3 transition-all">
                  Learn More <ChevronRight className="h-4 w-4" />
                </Link>
              </SpotlightCard>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="h-full"
          >
            <div className="bg-card/80 p-8 md:p-12 rounded-2xl shadow-[var(--shadow-soft)] border border-border flex flex-col justify-center items-center text-center h-full relative overflow-hidden group">
              <Lightbulb weight="duotone" className="h-10 w-10 text-accent-tertiary mb-4 relative z-10" />
              <h3 className="text-xl md:text-2xl font-serif font-light mb-4 relative z-10 text-foreground">Need a Custom Strategy?</h3>
              <p className="text-muted-foreground text-sm mb-8 relative z-10 leading-relaxed font-light">
                We provide practical ways to go after your dreams with handholding support from industry veterans.
              </p>
              <Link href="/contact-us" className="bg-primary text-primary-foreground px-8 py-4 rounded font-bold hover:scale-[1.01] transition-all w-full text-center relative z-10 text-sm tracking-wide">
                Contact Expert
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
