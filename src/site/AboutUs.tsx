"use client";

import { motion } from 'motion/react';
import Link from 'next/link';
import { Eye, ShieldCheck, Target } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import InteractiveTree from '../components/InteractiveTree';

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
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHeader
        category="Our Identity"
        title="The architects of business scale."
        description="Trans-Venture is a premium advisory platform for founders who need M&A clarity, growth leverage, and global execution."
      />

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">We build the operating system behind the next phase of growth.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              The work spans transaction strategy, operational readiness, and ecosystem access. The goal is simple: make the business more valuable, more durable, and easier to scale.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed border-l-4 border-accent pl-6 font-medium italic">
              "A company should be structurally ready for expansion before it chases it."
            </p>
          </div>

          <div className="grid gap-4">
            {principles.map((item) => (
              <div key={item.title} className="glass-panel p-8 hover:border-accent/30 transition-all duration-300">
                <item.icon className="h-8 w-8 text-accent mb-5" />
                <h3 className="text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
            <div className="glass-panel p-8 border border-accent/20 hover:border-accent/40 transition-all duration-300">
              <ShieldCheck className="h-8 w-8 text-accent-secondary mb-5" />
              <h3 className="text-2xl font-bold text-foreground mb-3">Core philosophy</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                We help leadership teams become shock-proof with better strategy, better systems, and better access to capital and partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-accent mb-4">Growth Networks</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
              An ecosystem of connected capability.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Just like a healthy, branching root network, sustainable enterprise growth depends on connected intelligence. We align technology solutions, transaction networks, and premier talent hubs into a cohesive, highly resilient capital model.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 text-xs font-semibold rounded-full border border-border bg-secondary text-muted-foreground">
                Organic Growth
              </span>
              <span className="px-3 py-1 text-xs font-semibold rounded-full border border-border bg-secondary text-muted-foreground">
                Global Nodes
              </span>
              <span className="px-3 py-1 text-xs font-semibold rounded-full border border-border bg-secondary text-muted-foreground">
                Connected Exits
              </span>
            </div>
          </div>
          <div className="lg:col-span-7">
            <InteractiveTree />
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-accent mb-2">Next step</p>
            <h2 className="text-2xl md:text-4xl font-bold text-foreground">Start with a conversation.</h2>
          </div>
          <Link href="/contact-us" className="btn-brand">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}