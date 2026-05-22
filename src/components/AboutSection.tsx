"use client";

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Eye, Target, MapPin, Phone, Mail, Sparkles, Building, Landmark } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-background overflow-hidden transition-colors duration-300">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <p className="type-eyebrow mb-3 tracking-[0.3em]">Company Profile</p>
          <h2 className="type-section">
            Specialized Growth & M&A Advisory <br />
            for Enterprise IT Leaders.
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Bento Card 1: Core Narrative (Left - Col Span 7) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-10 rounded-2xl bg-secondary/30 border border-border backdrop-blur-xl flex flex-col justify-between h-full group"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Our Positioning</span>
                  <span className="h-px w-6 bg-border" />
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-light text-foreground leading-snug">
                  We scale founders to become completely resilient in volatile tech markets.
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-light">
                  Trans-Venture is a specialized growth and transaction advisory boutique for IT services and tech corporations. We partner closely with entrepreneurs, functioning as temporary co-founders to coordinate global capability centers, structure exit plans, and secure capital.
                </p>
                <div className="text-sm md:text-base text-foreground leading-relaxed font-medium italic border-l-2 border-border pl-6 bg-secondary/20 py-4 pr-4 rounded-r-xl">
                  "We act as your corporate co-pilot, engineering stable business models to support double-digit growth multiples."
                </div>
              </div>

              {/* Vision and Mission Nodes */}
              <div className="grid sm:grid-cols-2 gap-6 mt-8 pt-8 border-t border-border">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-secondary rounded text-muted-foreground"><Eye size={16} /></div>
                    <h4 className="text-sm font-bold text-foreground">Our Vision</h4>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed font-light">
                    Transforming emerging markets into IT powerhouses by co-investing mentoring and resources in the growth of B2B founders.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-secondary rounded text-muted-foreground"><Target size={16} /></div>
                    <h4 className="text-sm font-bold text-foreground">Our Mission</h4>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed font-light">
                    Enabling executive teams to access global capitalization avenues without worrying about environmental disruptions.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bento Card 2: Value System (Right - Col Span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-10 rounded-2xl bg-card/80 border border-border shadow-[var(--shadow-soft)] backdrop-blur-xl flex flex-col justify-between h-full group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Capability Spectrum</span>
                  <Sparkles size={14} className="text-muted-foreground" />
                </div>
                <h3 className="text-xl md:text-2xl font-serif font-light text-foreground mb-4">Transformation Core</h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed font-light mb-6">
                  We deploy structured frameworks across six execution vectors to optimize long-term promoter exits.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { title: 'Strategic Advisory', desc: 'Exit planning support' },
                    { title: 'Tech Enablement', desc: 'Alliance architectures' },
                    { title: 'Global Expansion', desc: 'Offshore scaling hubs' },
                    { title: 'Investor Access', desc: 'Growth syndicate access' },
                    { title: 'IPO Readiness', desc: 'S-1 audit preparedness' },
                    { title: 'M&A Strategy', desc: 'Accretive model design' }
                  ].map((val) => (
                    <div 
                      key={val.title} 
                      className="flex gap-2.5 bg-background p-3 rounded-xl border border-border hover:border-accent/30 transition-all duration-300 shadow-sm"
                    >
                      <ShieldCheck className="h-4 w-4 text-accent-secondary shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-foreground block">{val.title}</span>
                        <span className="text-[9px] text-muted-foreground font-bold block">{val.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stat Nodes */}
              <div className="mt-8 pt-6 border-t border-border grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary rounded border border-border text-muted-foreground"><Building size={16} /></div>
                  <div>
                    <span className="text-[10px] text-muted-foreground font-bold uppercase block">Headquarters</span>
                    <span className="text-xs font-bold text-foreground">Mumbai, IN</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary rounded border border-border text-muted-foreground"><Landmark size={16} /></div>
                  <div>
                    <span className="text-[10px] text-muted-foreground font-bold uppercase block">Deal Corridor</span>
                    <span className="text-xs font-bold text-foreground">London / Global</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bento Card 3: Reach Out Terminal (Full Width - Col Span 12) */}
          <div className="lg:col-span-12">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-card/80 border border-border shadow-[var(--shadow-soft)] backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-8 group"
            >
              <div className="space-y-2 max-w-xl text-center md:text-left">
                <span className="text-[10px] font-bold text-accent-tertiary uppercase tracking-widest block">Advisory Engagement</span>
                <h4 className="text-xl font-bold font-serif text-foreground">Ready to initiate strategic evaluation?</h4>
                <p className="text-xs text-muted-foreground font-light leading-relaxed">
                  Connect with our Transaction Execution Desk directly. All mandates are subject to compliance verification and confidentiality agreements.
                </p>
              </div>

              {/* Action Contact Items */}
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
                <div className="flex items-center gap-3 bg-background p-4 rounded-2xl border border-border shadow-sm min-w-[200px]">
                  <div className="p-2.5 bg-accent/10 rounded-xl text-accent"><Mail size={16} /></div>
                  <div>
                    <span className="text-[9px] text-muted-foreground font-bold uppercase block">Secure Email</span>
                    <span className="text-xs font-bold text-foreground">alliance@trans-venture.in</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-background p-4 rounded-2xl border border-border shadow-sm min-w-[200px]">
                  <div className="p-2.5 bg-accent-secondary/10 rounded-xl text-accent-secondary"><Phone size={16} /></div>
                  <div>
                    <span className="text-[9px] text-muted-foreground font-bold uppercase block">Deal Desk Call</span>
                    <span className="text-xs font-bold text-foreground">+91 77380 81878</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
