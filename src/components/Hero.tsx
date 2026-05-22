"use client";

import React from "react";
import { motion } from "motion/react";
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
  { label: "Buyer M&A", href: SOLUTION_ROUTES.maBuyer },
  { label: "Seller Exit", href: SOLUTION_ROUTES.maSeller },
  { label: "GCC Setup", href: SOLUTION_ROUTES.gcc },
  { label: "Fundraising", href: SOLUTION_ROUTES.fundraising },
  { label: "Technology", href: SOLUTION_ROUTES.technology },
  { label: "Ecosystem", href: SOLUTION_ROUTES.ecosystem },
];

const stats = [
  { label: "EBITDA multiples", val: "10x–14x", desc: "Promoter exit valuations" },
  { label: "Capital pipeline", val: "$500M+", desc: "Institutional network" },
  { label: "GCC seats scaled", val: "5,000+", desc: "Offshore deployment" },
  { label: "Mandates delivered", val: "50+", desc: "Tech & IT services" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-[5.5rem] pb-16 text-foreground lg:pt-32 lg:pb-24">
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
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition hover:scale-[1.02] hover:opacity-95"
              >
                Inquire strategy
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href={MAIN_ROUTES.whatWeDo}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-8 py-4 text-sm font-semibold backdrop-blur-sm transition hover:border-accent/40 hover:bg-secondary"
              >
                Explore mandates
              </Link>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-[11px] font-medium text-muted-foreground transition hover:border-accent/30 hover:text-accent"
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
              <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background:
                    "radial-gradient(80% 60% at 100% 0%, color-mix(in srgb, var(--accent) 18%, transparent), transparent)",
                }}
              />

              <div className="relative space-y-6">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#3ca2fa]">
                    // Investment mandate
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
                    Active advisory pillars
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Structured paths from capability build to liquidity and
                    capital events.
                  </p>
                </div>

                <div className="space-y-4">
                  {pillars.map((item, idx) => (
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

        <motion.div
          className="mt-16 grid grid-cols-2 gap-4 lg:mt-20 lg:grid-cols-4 lg:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-border bg-card/50 p-5 transition hover:border-accent/25 hover:bg-secondary/40 lg:p-6"
            >
              <p className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                {stat.val}
              </p>
              <p className="mt-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-muted-foreground/90">{stat.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
