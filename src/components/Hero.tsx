"use client";

import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Landmark,
  Sparkles,
  TrendingUp,
  Briefcase,
} from "lucide-react";
import Link from "next/link";
import { MAIN_ROUTES, SOLUTION_ROUTES } from "@/src/lib/nav-config";

const pillars = [
  {
    icon: Building2,
    title: "Global Capability Centers",
    desc: "Scale offshore delivery nodes before your exit or growth event.",
    href: SOLUTION_ROUTES.gcc,
  },
  {
    icon: Briefcase,
    title: "Cross-Border M&A Exits",
    desc: "Competitive processes with strategic buyers in NA & EU.",
    href: SOLUTION_ROUTES.maSeller,
  },
  {
    icon: TrendingUp,
    title: "Private Growth Syndication",
    desc: "Institutional networks and family offices for tech scale-ups.",
    href: SOLUTION_ROUTES.growth,
  },
];

const quickLinks = [
  { label: "Buyer M&A",   href: SOLUTION_ROUTES.maBuyer },
  { label: "Seller Exit", href: SOLUTION_ROUTES.maSeller },
  { label: "GCC Setup",   href: SOLUTION_ROUTES.gcc },
  { label: "Fundraising", href: SOLUTION_ROUTES.fundraising },
  { label: "Technology",  href: SOLUTION_ROUTES.technology },
  { label: "Ecosystem",   href: SOLUTION_ROUTES.ecosystem },
];

const stats = [
  { label: "EBITDA multiples", val: "10x–14x", desc: "Promoter exit valuations" },
  { label: "Capital pipeline",  val: "$500M+",  desc: "Institutional network" },
  { label: "GCC seats scaled",  val: "5,000+",  desc: "Offshore deployment" },
  { label: "Mandates delivered",val: "50+",     desc: "Tech & IT services" },
];

// Scrolling service cards — real Unsplash images + your services
const serviceCards = [
  {
    category: "M&A ADVISORY",
    title: "Sell-side exits at premium multiples",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=520&fit=crop&q=80",
    href: SOLUTION_ROUTES.maSeller,
  },
  {
    category: "GCC SETUP",
    title: "Offshore delivery hubs in India",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=520&fit=crop&q=80",
    href: SOLUTION_ROUTES.gcc,
  },
  {
    category: "FUNDRAISING",
    title: "Capital access & IPO readiness",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=520&fit=crop&q=80",
    href: SOLUTION_ROUTES.fundraising,
  },
  {
    category: "GROWTH ADVISORY",
    title: "10x scale for tech service firms",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=520&fit=crop&q=80",
    href: SOLUTION_ROUTES.growth,
  },
  {
    category: "BUYER M&A",
    title: "Strategic acquisition mandates",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=520&fit=crop&q=80",
    href: SOLUTION_ROUTES.maBuyer,
  },
  {
    category: "ECOSYSTEM",
    title: "Hyperscaler alliance architecture",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=520&fit=crop&q=80",
    href: SOLUTION_ROUTES.ecosystem,
  },
  {
    category: "TECHNOLOGY",
    title: "Modern stack enablement",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=520&fit=crop&q=80",
    href: SOLUTION_ROUTES.technology,
  },
  {
    category: "STAFF AUGMENTATION",
    title: "Vetted senior tech talent",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=520&fit=crop&q=80",
    href: SOLUTION_ROUTES.staffAug,
  },
];

// Duplicate for seamless infinite loop
const loopCards = [...serviceCards, ...serviceCards];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-[5.5rem] pb-0 text-foreground lg:pt-32">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-accent-secondary/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[24rem] w-[24rem] rounded-full bg-accent/12 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 executive-grid opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-12 lg:px-16">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <motion.div
            className="space-y-8 lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="type-eyebrow inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-4 py-2">
              <Sparkles className="size-3.5 text-accent-tertiary" />
              Growth & M&A Advisory
            </div>

            <h1 className="type-hero max-w-3xl">
              Capitalizing the next generation of{" "}
              <span className="bg-gradient-to-r from-accent via-accent-secondary to-accent bg-clip-text italic text-transparent">
                B2B tech leaders
              </span>
              .
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Trans-Venture partners with founders to build GCCs, run sell-side
              and buy-side M&A, and open capital — with hyperscaler alliances and
              execution discipline from Mumbai to London and Singapore.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={MAIN_ROUTES.contact}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition-all hover:scale-[1.01] hover:opacity-95 active:scale-[0.99]"
              >
                Inquire strategy
                <ArrowRight className="size-4 animate-pulse" />
              </Link>
              <Link
                href={MAIN_ROUTES.whatWeDo}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border/85 bg-background/50 px-8 py-4 text-sm font-semibold backdrop-blur-md transition-all hover:border-accent/40 hover:bg-secondary/80 active:scale-[0.99]"
              >
                Explore mandates
              </Link>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-[10px] tracking-wider uppercase rounded-full border border-border bg-secondary/40 px-3 py-1.5 text-muted-foreground transition-all duration-200 hover:border-accent/30 hover:bg-secondary hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Deal corridors
              </span>
              <div className="flex flex-wrap gap-4 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground sm:gap-8">
                <span>London desk</span>
                <span>Mumbai HQ</span>
                <span>Singapore hub</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/90 p-8 shadow-[var(--shadow-lift)] backdrop-blur-xl lg:p-10">
              <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(80%_60%_at_100%_0%,rgba(36,84,198,0.18),transparent)]" />

              <div className="relative space-y-6">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#3ca2fa]">
                    // Investment mandate
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
                    Active advisory pillars
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Structured paths from capability build to liquidity and capital events.
                  </p>
                </div>

                <div className="space-y-4">
                  {pillars.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="group flex gap-4 rounded-xl border border-transparent p-3 transition hover:border-border hover:bg-secondary/60"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-accent transition group-hover:border-accent/30 group-hover:bg-accent/10">
                        <item.icon className="size-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-foreground group-hover:text-accent">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                          {item.desc}
                        </span>
                      </span>
                      <ArrowRight className="ml-auto size-4 shrink-0 self-center text-muted-foreground opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-accent" />
                    </Link>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 animate-pulse rounded-full bg-success" />
                    Transaction active
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Landmark className="size-3 text-accent-tertiary" />
                    SEBI / SEC aligned
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          className="mt-16 lg:mt-20 border-t border-border pt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`px-6 lg:px-10 ${i === 0 ? 'pl-0' : ''} ${i === stats.length - 1 ? 'pr-0' : ''}`}>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground/60 mb-2">
                  {stat.label}
                </p>
                <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                  {stat.val}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Scrolling service cards carousel ─────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-16 w-full overflow-hidden pb-16"
      >
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-r from-background to-transparent md:w-48" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-l from-background to-transparent md:w-48" />

        {/* Scrolling track */}
        <motion.div
          className="flex gap-5"
          animate={{ x: [0, -(serviceCards.length * 300)] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: serviceCards.length * 4,
              ease: "linear",
            },
          }}
          style={{ width: "max-content", paddingLeft: "20px" }}
        >
          {loopCards.map((card, i) => (
            <Link
              key={i}
              href={card.href}
              className="group relative flex-shrink-0 overflow-hidden rounded-2xl"
              style={{ width: 280, height: 380 }}
            >
              {/* Optimized Image */}
              <Image
                src={card.image}
                alt={card.title}
                width={280}
                height={380}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                quality={75}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-white/70">
                  {card.category}
                </span>
                <h3 className="font-display text-[17px] font-semibold leading-snug text-white">
                  {card.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/60 transition-all duration-200 group-hover:text-white group-hover:gap-2.5">
                  Learn more <ArrowRight size={11} />
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
