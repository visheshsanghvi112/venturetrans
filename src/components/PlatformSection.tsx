"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ArrowRight, ShieldAlert, Cpu, Network, Briefcase, TrendingUp, Globe2 } from 'lucide-react';
import Link from 'next/link';
import { SpotlightCard } from './SpotlightCard';

interface TabItem {
  id: string;
  name: string;
  tag: string;
  title: string;
  desc: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  visual: React.ReactNode;
}

export default function PlatformSection() {
  const [activeTab, setActiveTab] = useState('strategy');

  const tabs: TabItem[] = [
    {
      id: 'strategy',
      name: 'Strategy & M&A',
      tag: 'Strategic Mandates',
      title: 'Navigate complex transactions with absolute confidence',
      desc: 'We engineer premium sell-side and buy-side mandates for technology and IT services companies globally, maximizing valuation outcomes through disciplined execution.',
      features: [
        'Strategic Buyer/Seller Identification',
        'End-to-End Transaction Advisory',
        'Precise Synergy & Valuation Modeling'
      ],
      ctaText: 'Explore Transaction advisory',
      ctaHref: '/solutions/merger-acquisitions-seller',
      visual: (
        <div className="relative w-full h-full p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <span className="text-[10px] font-mono tracking-widest text-accent uppercase">M&A Synergy Matrix</span>
            <span className="text-[10px] font-mono bg-accent-secondary/10 text-accent-secondary px-2 py-0.5 rounded">Active Mandates</span>
          </div>
          <div className="space-y-4">
            <div className="bg-brand-primary p-4 rounded-xl border border-border-light flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg text-accent"><Briefcase size={16} /></div>
                <div>
                  <h4 className="text-xs font-bold">Project Alpha Exit</h4>
                  <p className="text-[10px] text-muted-foreground">Tech Services Sell-side</p>
                </div>
              </div>
              <span className="text-xs font-bold">$120M</span>
            </div>
            <div className="bg-brand-primary p-4 rounded-xl border border-border-light flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent-secondary/10 rounded-lg text-accent-secondary"><Network size={16} /></div>
                <div>
                  <h4 className="text-xs font-bold">GCC Synergy Hub</h4>
                  <p className="text-[10px] text-muted-foreground">Infrastructure Integration</p>
                </div>
              </div>
              <span className="text-xs font-mono text-accent-secondary font-bold">14.2% Premium</span>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-border-light flex items-center justify-between text-[10px] text-muted-foreground">
            <span>Telemetry: Secure M&A Board</span>
            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
          </div>
        </div>
      )
    },
    {
      id: 'growth',
      name: 'Growth Advisory',
      tag: 'Scale Operations',
      title: 'Accelerate revenue and engineer global market entry',
      desc: 'Our structured growth framework aligns sales enablement, operational readiness, and enterprise client acquisition to help founders achieve sustainable double-digit growth.',
      features: [
        'Structured Go-to-Market playbooks',
        'Sales Pipeline & Performance auditing',
        'Direct Access to U.S, EMEA & APAC networks'
      ],
      ctaText: 'Explore Growth systems',
      ctaHref: '/solutions/growth-advisory',
      visual: (
        <div className="relative w-full h-full p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-accent uppercase">Revenue Telemetry</span>
            <span className="text-[10px] font-mono text-muted-foreground">12 Month Target</span>
          </div>
          <div className="flex-grow flex items-end gap-2 h-36">
            {[30, 45, 35, 60, 55, 75, 90, 85, 100].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div 
                  className={`w-full rounded-t-sm transition-all duration-1000 ${i === 8 ? 'chart-bar-active' : 'chart-bar'}`}
                  style={{ height: `${val}%` }}
                />
                <span className="text-[8px] font-mono text-muted-foreground">M{i+1}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border-light flex justify-between items-center">
            <div className="flex items-center gap-2">
              <TrendingUp size={12} className="text-accent-secondary" />
              <span className="text-xs font-bold text-foreground">+10x Scale Factor</span>
            </div>
            <span className="text-[9px] font-mono bg-accent/10 text-accent px-2 py-0.5 rounded">Real-time projections</span>
          </div>
        </div>
      )
    },
    {
      id: 'hubs',
      name: 'Global Capability Hubs (GCC)',
      tag: 'Offshore Integration',
      title: 'Deploy high-performance delivery centers in India',
      desc: 'Avoid capital drag and operational delays. We handle the end-to-end infrastructure setup, talent acquisition, and local regulatory compliance for your offshore center.',
      features: [
        'Turnkey GCC setup & operational management',
        'Top-tier Engineering recruitment pipelines',
        'Complete legal and compliance protection'
      ],
      ctaText: 'Explore GCC capabilities',
      ctaHref: '/solutions/gcc-setup',
      visual: (
        <div className="relative w-full h-full p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-accent uppercase">GCC Delivery Blueprint</span>
            <div className="flex items-center gap-1.5"><Globe2 size={10} className="text-accent-secondary" /><span className="text-[9px] font-mono text-accent-secondary">Online</span></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-brand-primary p-4 rounded-xl border border-border-light text-center">
              <span className="text-[9px] text-muted-foreground font-bold block uppercase mb-1">Operational Capacity</span>
              <span className="text-xl font-extrabold text-foreground font-mono">99.8%</span>
            </div>
            <div className="bg-brand-primary p-4 rounded-xl border border-border-light text-center">
              <span className="text-[9px] text-muted-foreground font-bold block uppercase mb-1">Offshore Talent Pool</span>
              <span className="text-xl font-extrabold text-foreground font-mono">1,200+</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border-light flex items-center justify-between text-[10px] text-muted-foreground">
            <span>Location: Bangalore / Mumbai Hubs</span>
            <span className="text-accent font-bold">Standard SLA</span>
          </div>
        </div>
      )
    },
    {
      id: 'alliances',
      name: 'Ecosystem Alliances',
      tag: 'Hyperscaler Strategy',
      title: 'Architect premium enterprise partner integration',
      desc: 'Build scale and authority by integrating with the world\'s leading platforms (SAP, Databricks, Snowflake, Salesforce). We open alliance opportunities that elevate market cap.',
      features: [
        'Alliances Mapping & partner onboarding',
        'SaaS Co-selling & GTM structures',
        'Technical architecture roadmap design'
      ],
      ctaText: 'Explore Ecosystem solutions',
      ctaHref: '/solutions/ecosystem',
      visual: (
        <div className="relative w-full h-full p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-accent uppercase">Ecosystem Connectors</span>
            <span className="text-[10px] font-mono bg-accent/10 text-accent px-2 py-0.5 rounded">Active Network</span>
          </div>
          <div className="grid grid-cols-4 gap-2 items-center justify-items-center bg-brand-primary p-4 rounded-xl border border-border-light">
            {['/images/SAP.png', '/images/databricks.png', '/images/Snowflake.png', '/images/Salesforce.png'].map((src, idx) => (
              <div key={idx} className="h-10 w-full flex items-center justify-center filter grayscale opacity-70 hover:grayscale-0 hover:opacity-100 dark:brightness-110 transition-all p-1">
                <img src={src} alt="partner" className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border-light flex items-center justify-between text-[10px] text-muted-foreground">
            <span>Hyperscaler & OEM Connect</span>
            <Cpu size={12} className="text-accent" />
          </div>
        </div>
      )
    }
  ];

  const activeTabContent = tabs.find(tab => tab.id === activeTab) || tabs[0];

  return (
    <section className="py-24 md:py-32 bg-brand-secondary border-y border-border-light overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-[0.3em] mb-4 block leading-none">
            The Trans-Venture Platform
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-foreground leading-[1.1] tracking-tight">
            Build and execute growth, <br />
            fundraising and partnerships
          </h2>
        </div>

        {/* Tab List Pill Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer duration-300 ${
                  isSelected
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-brand-primary text-muted-foreground hover:text-foreground hover:bg-secondary border border-border-light'
                }`}
              >
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content Box */}
        <div className="relative min-h-[500px] lg:min-h-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-stretch"
            >
              {/* Left Column: Platform Details */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <span className="text-[10px] tracking-widest text-muted-foreground font-bold uppercase mb-4 block">
                  {activeTabContent.tag}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-light text-foreground leading-tight mb-6">
                  {activeTabContent.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 font-light">
                  {activeTabContent.desc}
                </p>

                {/* Bullet Points */}
                <div className="space-y-4 mb-10">
                  {activeTabContent.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle2 size={16} className="text-accent-secondary shrink-0" />
                      <span className="text-xs font-bold text-foreground">{feat}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={activeTabContent.ctaHref}
                  className="inline-flex items-center gap-2 text-foreground font-bold text-xs uppercase tracking-widest hover:gap-3.5 transition-all group w-fit cursor-pointer"
                >
                  {activeTabContent.ctaText}
                  <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>

              {/* Right Column: High-fidelity Visual Display */}
              <div className="lg:col-span-6 flex items-stretch">
                <SpotlightCard className="w-full flex-grow flex items-center justify-center overflow-hidden border border-border-light bg-brand-primary p-0 min-h-[300px]" glowColor="rgba(29, 78, 216, 0.08)">
                  {activeTabContent.visual}
                </SpotlightCard>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

