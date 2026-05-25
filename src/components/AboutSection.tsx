"use client";

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { MAIN_ROUTES } from '@/src/lib/nav-config';

// ─── Manifesto numbers ────────────────────────────────────────────────────────
const proof = [
  { val: '50+',     label: 'Mandates delivered',    sub: 'across IT & tech services' },
  { val: '$500M+',  label: 'Capital pipeline',       sub: 'institutional network' },
  { val: '5,000+',  label: 'GCC seats scaled',       sub: 'offshore deployment' },
  { val: '10–14×',  label: 'EBITDA exit multiples',  sub: 'promoter valuations' },
];

// ─── Capabilities ─────────────────────────────────────────────────────────────
const capabilities = [
  'Sell-side M&A exits',
  'Buy-side acquisition mandates',
  'Global Capability Center setup',
  'Fundraising & IPO readiness',
  'Growth advisory & GTM',
  'Hyperscaler alliance architecture',
  'Staff augmentation',
  'Technology stack enablement',
];

export default function AboutSection() {
  return (
    <>
      {/* ── Manifesto strip ─────────────────────────────────────────────────── */}
      <section className="bg-primary text-primary-foreground py-20 md:py-28 overflow-hidden relative">
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)', backgroundSize: '48px 48px' }}
        />
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
          {/* Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mb-16 md:mb-20"
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-primary-foreground/40 mb-6">
              Our conviction
            </p>
            <h2 className="font-editorial text-3xl md:text-5xl lg:text-6xl font-light leading-[1.1] tracking-tight text-primary-foreground">
              The best founders don't just build companies.{' '}
              <span className="italic text-primary-foreground/60">
                They build leverage.
              </span>
            </h2>
            <p className="mt-6 text-base md:text-lg text-primary-foreground/60 max-w-2xl leading-relaxed font-light">
              Trans-Venture exists for the founder who is ready to stop operating and start capitalizing. We bring the M&A network, the GCC infrastructure, and the capital access — so you can focus on what you built.
            </p>
          </motion.div>

          {/* Numbers */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-4 border-t border-primary-foreground/10 pt-10"
          >
            {proof.map((p, i) => (
              <div key={p.label} className={`py-6 ${i !== 0 ? 'lg:border-l border-primary-foreground/10 lg:pl-8' : ''} ${i < 2 ? 'pr-6 lg:pr-0' : 'pl-6 lg:pl-0'}`}>
                <p className="font-display text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">
                  {p.val}
                </p>
                <p className="mt-2 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-primary-foreground/50">
                  {p.label}
                </p>
                <p className="mt-0.5 text-xs text-primary-foreground/35">{p.sub}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── About / capabilities ─────────────────────────────────────────────── */}
      <section id="about" className="py-20 md:py-28 bg-background overflow-hidden">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">

            {/* Left — narrative */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <p className="type-eyebrow mb-4 tracking-[0.3em]">Who we are</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
                A boutique advisory firm built for the next generation of B2B tech leaders.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-6">
                We partner with founders at the inflection point — when the business is ready to scale, exit, or raise. Our team brings decades of hands-on experience across M&A, GCC buildouts, and institutional capital.
              </p>
              <blockquote className="border-l-2 border-accent pl-5 py-1 mb-8">
                <p className="text-base text-foreground font-medium italic leading-relaxed">
                  "We act as your corporate co-pilot, engineering stable business models to support double-digit growth multiples."
                </p>
              </blockquote>

              <div className="flex flex-col gap-3">
                <Link
                  href={MAIN_ROUTES.contact}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:gap-3 transition-all"
                >
                  Start a conversation <ArrowRight size={14} />
                </Link>
                <Link
                  href={MAIN_ROUTES.about}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
                >
                  About Trans-Venture <ArrowRight size={14} />
                </Link>
              </div>

              {/* Contact strip */}
              <div className="mt-10 pt-8 border-t border-border space-y-3">
                <a href="mailto:alliance@trans-venture.in" className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <Mail size={13} className="text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    alliance@trans-venture.in
                  </span>
                </a>
                <a href="tel:+917738081878" className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <Phone size={13} className="text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    +91 77380 81878
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Right — capabilities + image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7 space-y-8"
            >
              {/* Full-bleed image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-secondary">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&h=506&fit=crop&q=85"
                  alt="Trans-Venture advisory team"
                  className="w-full h-full object-cover"
                />
                {/* Overlay with stat */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/60 mb-1">
                      Deal corridors
                    </p>
                    <p className="text-white font-semibold text-sm">
                      Mumbai · London · Singapore
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-white/70 text-[11px] font-mono">Transaction active</span>
                  </div>
                </div>
              </div>

              {/* Capabilities grid */}
              <div>
                <p className="type-eyebrow mb-4">What we do</p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-0">
                  {capabilities.map((cap, i) => (
                    <motion.div
                      key={cap}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                      className="flex items-center gap-3 py-3 border-b border-border/50 last:border-0"
                    >
                      <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                      <span className="text-sm text-foreground font-medium">{cap}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Office locations */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { city: 'Mumbai', role: 'Headquarters', img: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=300&h=200&fit=crop&q=80' },
                  { city: 'London', role: 'Deal Desk',    img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=300&h=200&fit=crop&q=80' },
                  { city: 'Singapore', role: 'Asia Hub',  img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=300&h=200&fit=crop&q=80' },
                ].map(loc => (
                  <div key={loc.city} className="relative rounded-xl overflow-hidden aspect-[3/2] group">
                    <img
                      src={loc.img}
                      alt={loc.city}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-3">
                      <p className="text-white font-bold text-[13px] leading-none">{loc.city}</p>
                      <p className="text-white/60 text-[10px] font-mono mt-0.5">{loc.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
