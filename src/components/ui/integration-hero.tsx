"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Bolt } from "lucide-react";
import { Button } from "@/src/components/ui/button";

const ICONS_ROW1 = [
  "https://cdn-icons-png.flaticon.com/512/5968/5968854.png",
  "https://cdn-icons-png.flaticon.com/512/732/732221.png",
  "https://cdn-icons-png.flaticon.com/512/733/733609.png",
  "https://cdn-icons-png.flaticon.com/512/732/732084.png",
  "https://cdn-icons-png.flaticon.com/512/733/733585.png",
  "https://cdn-icons-png.flaticon.com/512/281/281763.png",
  "https://cdn-icons-png.flaticon.com/512/888/888879.png",
];

const ICONS_ROW2 = [
  "https://cdn-icons-png.flaticon.com/512/174/174857.png",
  "https://cdn-icons-png.flaticon.com/512/906/906324.png",
  "https://cdn-icons-png.flaticon.com/512/888/888841.png",
  "https://cdn-icons-png.flaticon.com/512/5968/5968875.png",
  "https://cdn-icons-png.flaticon.com/512/906/906361.png",
  "https://cdn-icons-png.flaticon.com/512/732/732190.png",
  "https://cdn-icons-png.flaticon.com/512/888/888847.png",
];

const repeatedIcons = (icons: string[], repeat = 4) =>
  Array.from({ length: repeat }).flatMap(() => icons);

export default function IntegrationHero() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-background py-24 sm:py-28 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--grid-color)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground shadow-sm backdrop-blur-xl">
          <Bolt className="h-3.5 w-3.5 text-accent-tertiary" />
          Integrations
        </span>

        <h2 className="mx-auto mt-5 max-w-4xl font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Integrate with the tools that already run your business.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Connect enterprise platforms, cloud systems, and productivity apps into one advisory-ready operating picture.
        </p>

        <Button
          asChild
          size="lg"
          className="mt-8 rounded-lg bg-primary px-6 text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-primary/90"
        >
          <Link href="/contact-us" className="gap-2">
            Start integration review
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>

        <div className="relative mt-14 overflow-hidden pb-2">
          <div className="flex w-max gap-10 whitespace-nowrap animate-scroll-left">
            {repeatedIcons(ICONS_ROW1, 4).map((src, i) => (
              <div
                key={i}
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1"
              >
                <img src={src} alt="" className="h-10 w-10 object-contain" />
              </div>
            ))}
          </div>

          <div className="mt-6 flex w-max gap-10 whitespace-nowrap animate-scroll-right">
            {repeatedIcons(ICONS_ROW2, 4).map((src, i) => (
              <div
                key={i}
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1"
              >
                <img src={src} alt="" className="h-10 w-10 object-contain" />
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-background to-transparent sm:w-36" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-background to-transparent sm:w-36" />
        </div>
      </div>
    </section>
  );
}
