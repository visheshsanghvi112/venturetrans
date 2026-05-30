"use client";

import gsap from 'gsap';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  Eye,
  Globe,
  Heart,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import InteractiveTree from '../components/DynamicInteractiveTree';

const stats = [
  { value: '50+', label: 'Deals Closed', icon: TrendingUp },
  { value: '$2B+', label: 'Transaction Value', icon: Target },
  { value: '15+', label: 'Countries', icon: Globe },
  { value: '100%', label: 'Client Satisfaction', icon: Heart },
];

const values = [
  {
    icon: Zap,
    title: 'Speed to Value',
    desc: 'We move fast without breaking things. Every engagement is designed to deliver measurable impact within weeks, not quarters.',
  },
  {
    icon: Rocket,
    title: 'Founder-First',
    desc: "Built by operators for operators. We understand the pressure, the pace, and the pivots because we've lived them.",
  },
  {
    icon: Lightbulb,
    title: 'Innovation Mindset',
    desc: "We don't follow playbooks, we write them. Every challenge is an opportunity to pioneer new approaches.",
  },
  {
    icon: Globe,
    title: 'Global Reach',
    desc: 'Local expertise, global network. We connect founders to capital, talent, and markets across 15+ countries.',
  },
];

const timeline = [
  { year: '2020', title: 'Foundation', desc: 'Started with a vision to bridge the gap between strategy and execution.' },
  { year: '2022', title: 'Global Expansion', desc: 'Expanded operations across Asia, Europe, and North America.' },
  { year: '2024', title: 'Tech Integration', desc: 'Launched proprietary tools for M&A intelligence and deal flow management.' },
  { year: '2026', title: 'Industry Leader', desc: 'Recognized as a top-tier advisory platform for high-growth companies.' },
];

const principles = [
  {
    icon: Eye,
    title: 'Strategic Vision',
    desc: 'We align capital, technology, and growth strategy into one execution layer.',
  },
  {
    icon: Target,
    title: 'Operator Mindset',
    desc: 'Our advice is built for outcomes, not slide decks or generic consulting language.',
  },
];

export default function AboutUsPage() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const textureRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!heroRef.current || !textureRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-float]',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08 },
      );

      gsap.to('[data-orb]', {
        y: -18,
        x: 10,
        duration: 5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
      });

      gsap.to(textureRef.current, {
        backgroundPosition: '100% 100%',
        duration: 12,
        ease: 'none',
        repeat: -1,
        yoyo: true,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.14),transparent_30%),radial-gradient(circle_at_top_right,rgba(6,182,212,0.12),transparent_28%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_55%)]" />
      <PageHeader
        category="Our Identity"
        title="The architects of business scale."
        description="Trans-Venture is a premium advisory platform for founders who need M&A clarity, growth leverage, and global execution."
      />

      <section className="relative border-b border-border/60 py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                data-hero-float
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="text-center"
              >
                <stat.icon className="mx-auto mb-3 h-7 w-7 text-accent" />
                <div className="mb-1 text-3xl font-semibold text-foreground md:text-4xl">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28">
        <div
          ref={textureRef}
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:32px_32px] opacity-60 [mask-image:radial-gradient(circle_at_center,black_65%,transparent_100%)]"
        />
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center" ref={heroRef}>
          <div className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl"
            >
              We build the operating system behind the next phase of growth.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
            >
              The work spans transaction strategy, operational readiness, and ecosystem access. The goal is simple: make the business more valuable, more durable, and easier to scale.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="max-w-2xl border-l border-accent/40 pl-5"
            >
              <p className="text-xl font-medium italic text-foreground md:text-2xl">
                A company should be structurally ready for expansion before it chases it.
              </p>
            </motion.div>
          </div>

          <div className="relative">
            <div className="absolute -left-10 top-4 hidden h-[360px] w-px bg-gradient-to-b from-transparent via-border to-transparent lg:block" />
            <div className="space-y-6">
              {principles.map((item, idx) => (
                <motion.div
                  key={item.title}
                  data-hero-float
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex items-start gap-4 border-b border-border/60 pb-5"
                >
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background/80">
                    <item.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}

              <motion.div
                data-hero-float
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="relative overflow-hidden border border-border/70 bg-secondary/30 px-6 py-6"
              >
                <div data-orb className="absolute right-4 top-4 h-16 w-16 rounded-full bg-accent/15 blur-xl" />
                <div data-orb className="absolute bottom-3 left-10 h-20 w-20 rounded-full bg-accent-tertiary/10 blur-2xl" />
                <div className="relative z-10 flex items-start gap-4">
                  <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-accent-secondary" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Core philosophy</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      We help leadership teams become shock-proof with better strategy, better systems, and better access to capital and partners.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-12 flex flex-col gap-3 md:mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">Our Values</p>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">What drives us forward</h2>
          </div>

          <div className="grid gap-0 md:grid-cols-2">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="border-t border-border/60 px-0 py-6 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-background/80">
                    <value.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{value.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <div className="mb-12 md:mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">Our Journey</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Building the future, one milestone at a time</h2>
          </div>

          <div className="relative pl-8 md:pl-10">
            <div className="absolute left-3 top-0 h-full w-px bg-border md:left-4" />
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative mb-10 last:mb-0"
              >
                <div className="absolute -left-[1.15rem] top-1 h-3 w-3 rounded-full bg-accent shadow-[0_0_0_6px_rgba(99,102,241,0.12)] md:-left-[1.05rem]" />
                <div className="flex flex-col gap-2 border-b border-border/60 pb-8 md:flex-row md:items-start md:justify-between md:gap-8">
                  <div className="min-w-[92px] text-sm font-semibold tracking-[0.2em] text-accent">{item.year}</div>
                  <div className="max-w-2xl">
                    <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-gradient-to-b from-background to-secondary/25 py-20 md:py-28">
        <div className="max-w-7xl mx-auto grid gap-12 px-6 md:px-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">Growth Networks</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
              An ecosystem of connected capability.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Sustainable enterprise growth depends on connected intelligence. We align technology solutions, transaction networks, and premier talent hubs into a cohesive, highly resilient capital model.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Organic Growth', 'Global Nodes', 'Connected Exits'].map((tag) => (
                <span key={tag} className="rounded-full border border-border bg-background/80 px-4 py-2 text-sm text-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-[1.75rem] border border-border/70 bg-background/70 p-4 shadow-[var(--shadow-soft)] backdrop-blur-xl md:p-6">
              <InteractiveTree />
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-border bg-foreground py-20 text-background md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.25),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.16),transparent_28%)]" />
        <div className="mx-auto max-w-4xl px-6 md:px-10 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent-tertiary">The Collective</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              Meet the team behind the strategy
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/70 md:text-2xl md:font-light">
              Our team combines decades of experience in M&A, venture capital, technology, and operations. We're operators, advisors, and builders who've been in your shoes.
            </p>
            <Link
              href="/our-team"
              className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white px-7 py-3.5 font-semibold text-foreground transition-transform hover:scale-[1.02] hover:bg-white/95"
            >
              Get to know us
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
