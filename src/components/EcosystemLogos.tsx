"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Database, Cpu, HardDrive } from 'lucide-react';

interface PartnerDetails {
  name: string;
  logo: string;
  glow: string;
  multiplier: string;
  tagline: string;
  description: string;
  solutions: string[];
}

const partners: PartnerDetails[] = [
  { 
    name: 'SAP', 
    logo: '/images/SAP.png', 
    glow: 'bg-[#008FD3]/5 dark:bg-[#008FD3]/10',
    multiplier: '+1.2x EBITDA',
    tagline: 'Enterprise ERP Alignment',
    description: 'We integrate core S/4HANA systems with offshore development nodes, optimizing backend operations and capital margins to present clean, robust balance sheets during strategic transactions.',
    solutions: ['S/4HANA Offshore Core', 'Margin Engineering', 'Financial Compliance Alignment']
  },
  { 
    name: 'Databricks', 
    logo: '/images/databricks.png', 
    glow: 'bg-[#FF6728]/5 dark:bg-[#FF6728]/10',
    multiplier: '+1.8x EBITDA',
    tagline: 'Proprietary IP & Lakehouse Moat',
    description: 'We architect modern data platform layers that serve as proprietary technology assets, enabling founders to claim intellectual property defensibility and secure top-tier valuation exit multiples.',
    solutions: [' Bespoke Data Lakehouse', 'Proprietary AI Moats', 'Strategic Buyer Valuation Audits']
  },
  { 
    name: 'Snowflake', 
    logo: '/images/Snowflake.png', 
    glow: 'bg-[#29BAF5]/5 dark:bg-[#29BAF5]/10',
    multiplier: '+1.5x EBITDA',
    tagline: 'Global Data Collaboration',
    description: 'Enabling highly secure, zero-latency database sharing models for offshore GCC centers, resolving cross-border latency problems and satisfying strict international compliance requirements.',
    solutions: ['Secure Data Sharing Hubs', 'Cross-Border Storage Systems', 'Offshore Node Integrations']
  },
  { 
    name: 'Salesforce', 
    logo: '/images/Salesforce.png', 
    glow: 'bg-[#00A1E0]/5 dark:bg-[#00A1E0]/10',
    multiplier: '+1.4x EBITDA',
    tagline: 'Recurring Revenue & Go-to-Market',
    description: 'We orchestrate direct co-selling relationships and custom Salesforce AppExchange systems that scale ARR, accelerating strategic pipeline velocity in North American and EMEA regions.',
    solutions: ['SaaS ARR Growth Mapping', 'GTM Co-selling Playbooks', 'Sales Pipeline Automation']
  },
  { 
    name: 'Microsoft', 
    logo: '/images/MIcrosoft.png', 
    glow: 'bg-[#F25022]/5 dark:bg-[#F25022]/10',
    multiplier: '+1.6x EBITDA',
    tagline: 'Cloud Infrastructure & Custom AI',
    description: 'Leveraging private Azure configurations and advanced OpenAI models to build intelligent offshore delivery modules, decreasing engineering overhead and boosting team performance.',
    solutions: ['Azure OpenAI Custom Engines', 'Offshore Infrastructure Optimization', 'Delivery Pipeline Automation']
  },
  { 
    name: 'Oracle', 
    logo: '/images/Oracle.png', 
    glow: 'bg-[#F01C24]/5 dark:bg-[#F01C24]/10',
    multiplier: '+1.3x EBITDA',
    tagline: 'Transactional Database Scale',
    description: 'Optimizing high-throughput database setups for financial and healthcare services, delivering the compliance and performance parameters required by elite private equity acquirers.',
    solutions: ['Database Scale Architecture', 'Security Compliance Audits', 'Strategic Transaction Readiness']
  },
  { 
    name: 'ServiceNow', 
    logo: '/images/Service-Now.png', 
    glow: 'bg-[#81DCC3]/5 dark:bg-[#81DCC3]/10',
    multiplier: '+1.4x EBITDA',
    tagline: 'Workflow Automation & SLA Tuning',
    description: 'We automate IT operations and team workflows to drive SLA compliance speeds, resulting in higher customer retention rates and stronger recurring cash flows.',
    solutions: ['ITOM/ITSM Workflow Optimization', 'Fulfillment Automation', 'Enterprise Service Integration']
  },
  { 
    name: 'Workday', 
    logo: '/images/Workday_Logo.png', 
    glow: 'bg-[#E89A1B]/5 dark:bg-[#E89A1B]/10',
    multiplier: '+1.3x EBITDA',
    tagline: 'Talent Capacity & GCC Retention',
    description: 'Setting up and scaling large engineering groups across Indian hubs, optimizing HCM systems to achieve low turnover rate and high recruitment speed for centers up to 5,000+ seats.',
    solutions: ['GCC Talent Retention Plans', 'Recruitment System Integrations', 'Offshore HR Optimization']
  },
];

export default function EcosystemLogos() {
  const [selectedPartner, setSelectedPartner] = useState<PartnerDetails>(partners[1]); // Default to Databricks

  return (
    <section className="bg-background border-y border-border py-20 sm:py-24 relative overflow-hidden font-sans transition-colors duration-300">
      {/* Background architectural fine lines grid & ambient light overlay */}
      <div className="absolute inset-0 grid-overlay opacity-60 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-accent/8 blur-[180px] rounded-full pointer-events-none" />

      {/* Narrative grid */}
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 mb-12 sm:mb-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-16">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                Co-Engineered Ecosystems
              </span>
              <span className="h-px w-8 bg-border" />
            </div>
            <h2 className="type-section leading-[1.1]">
              Syndicated with the World's <br className="hidden sm:inline" />
              Leading Enterprise Platforms.
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground font-light leading-relaxed">
              We orchestrate growth by aligning exits and Global Capability Centers (GCCs) with key enterprise platforms. Click a logo below to explore co-delivery synergy metrics.
            </p>
          </div>
        </div>
      </div>

      {/* Top Laser divider */}
      <div className="w-full h-px bg-border mb-8" />

      {/* Premium Horizontal Marquee */}
      <div className="relative w-full overflow-hidden py-4 z-10">
        {/* Apple-level edge fading masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 md:w-64 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 md:w-64 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Slow seamless marquee container */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] transition-all duration-500">
          
          {/* Track 1 */}
          <div className="flex gap-16 sm:gap-24 md:gap-32 items-center px-8 md:px-16">
            {partners.map((partner, idx) => (
              <div 
                key={`${partner.name}-m1-${idx}`} 
                onClick={() => setSelectedPartner(partner)}
                className={`h-16 sm:h-20 flex items-center justify-center group relative px-6 rounded-xl cursor-pointer transition-all duration-300 ${selectedPartner.name === partner.name ? 'bg-secondary scale-105 border border-border shadow-sm' : 'border border-transparent'}`}
              >
                <img 
                  src={partner.logo} 
                  alt={`${partner.name} Logo`} 
                  className="h-8 sm:h-10 md:h-12 object-contain w-auto max-w-[120px] sm:max-w-[150px] opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out" 
                />
              </div>
            ))}
          </div>

          {/* Track 2 (Duplicate for seamless loop) */}
          <div className="flex gap-16 sm:gap-24 md:gap-32 items-center px-8 md:px-16" aria-hidden="true">
            {partners.map((partner, idx) => (
              <div 
                key={`${partner.name}-m2-${idx}`} 
                onClick={() => setSelectedPartner(partner)}
                className={`h-16 sm:h-20 flex items-center justify-center group relative px-6 rounded-xl cursor-pointer transition-all duration-300 ${selectedPartner.name === partner.name ? 'bg-secondary scale-105 border border-border shadow-sm' : 'border border-transparent'}`}
              >
                <img 
                  src={partner.logo} 
                  alt={`${partner.name} Logo`} 
                  className="h-8 sm:h-10 md:h-12 object-contain w-auto max-w-[120px] sm:max-w-[150px] opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out" 
                />
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom Laser divider */}
      <div className="w-full h-px bg-border mt-8" />

      {/* Partner Detail Synergy Matrix Display */}
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 mt-12 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPartner.name}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="p-8 md:p-10 rounded-2xl bg-card/85 border border-border shadow-[var(--shadow-soft)] backdrop-blur-2xl grid lg:grid-cols-[0.8fr,1.2fr] gap-8 md:gap-12 items-center"
          >
            {/* Left side card preview */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-xl bg-background border border-border flex items-center justify-center p-3">
                  <img src={selectedPartner.logo} alt={selectedPartner.name} className="max-h-full max-w-full object-contain" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">Co-Delivery Strategy</span>
                  <h3 className="text-xl font-bold text-foreground mt-0.5">{selectedPartner.name} Alignment</h3>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Synergy Exit Leverage</span>
                <span className="inline-block text-xl font-serif text-foreground tracking-tight bg-secondary px-4 py-2 rounded border border-border">
                  {selectedPartner.multiplier}
                </span>
              </div>
            </div>

            {/* Right side narrative detail */}
            <div className="space-y-6 lg:border-l lg:border-border lg:pl-12">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-accent-tertiary uppercase tracking-widest flex items-center gap-1.5">
                  {selectedPartner.tagline}
                </span>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-medium">
                  {selectedPartner.description}
                </p>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Co-developed Integration Blocks</span>
                <div className="flex flex-wrap gap-2">
                  {selectedPartner.solutions.map((sol, index) => (
                    <span 
                      key={index} 
                      className="px-3.5 py-1.5 rounded-full text-xs font-bold text-foreground bg-secondary border border-border hover:border-accent/30 transition-colors"
                    >
                      {sol}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
}
