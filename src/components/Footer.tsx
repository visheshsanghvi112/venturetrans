"use client";

import React from "react";
import { Globe, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  FooterBackgroundGradient,
  TextHoverEffect,
} from "@/src/components/ui/hover-footer";
import { MAIN_ROUTES, SOLUTION_ROUTES } from "@/src/lib/nav-config";

const footerLinks = [
  {
    title: "Solutions",
    links: [
      { label: "Buyer Mandates", href: SOLUTION_ROUTES.maBuyer },
      { label: "Founder Exits", href: SOLUTION_ROUTES.maSeller },
      { label: "Growth Advisory", href: SOLUTION_ROUTES.growth },
      { label: "Global GCC", href: SOLUTION_ROUTES.gcc },
      { label: "Capital Raising", href: SOLUTION_ROUTES.fundraising },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "What We Do", href: MAIN_ROUTES.whatWeDo },
      { label: "About Us", href: MAIN_ROUTES.about },
      { label: "Our Team", href: MAIN_ROUTES.team },
      { label: "Insights", href: MAIN_ROUTES.blog },
      { label: "Technology", href: SOLUTION_ROUTES.technology },
      { label: "Partner Network", href: SOLUTION_ROUTES.ecosystem },
      { label: "Staff Augmentation", href: SOLUTION_ROUTES.staffAug },
    ],
  },
];

const contactInfo = [
  {
    icon: Mail,
    text: "alliance@trans-venture.in",
    href: "mailto:alliance@trans-venture.in",
  },
  {
    icon: Phone,
    text: "+91 77380 81878",
    href: "tel:+917738081878",
  },
  {
    icon: MapPin,
    text: "Mumbai, Maharashtra, India",
  },
];

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Globe, label: "Website", href: MAIN_ROUTES.home },
];

export default function Footer() {
  const footerRef = React.useRef<HTMLElement | null>(null);
  const [glow, setGlow] = React.useState({ x: 50, y: 100, active: false });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = footerRef.current?.getBoundingClientRect();
    if (!rect) return;

    setGlow({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <footer
      ref={footerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setGlow((current) => ({ ...current, active: false }))}
      className="relative mt-16 h-fit overflow-hidden border-t border-border/70 bg-background font-sans text-[#020617] shadow-none backdrop-blur-none sm:mt-20 dark:mx-4 dark:mb-8 dark:border-y dark:border-border dark:bg-card/95 dark:text-foreground dark:shadow-[var(--shadow-soft)] dark:backdrop-blur-xl sm:dark:rounded-2xl sm:dark:border-x md:dark:m-8 md:dark:rounded-3xl"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(99,102,241,0.03),transparent_15%),radial-gradient(circle_at_top_left,rgba(99,102,241,0.08),transparent_28%),radial-gradient(circle_at_top_right,rgba(6,182,212,0.06),transparent_24%)] dark:bg-none" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 overflow-hidden dark:hidden">
        <motion.div
          aria-hidden="true"
          className="absolute left-1/2 top-[3.25rem] h-[11rem] w-[52rem] -translate-x-1/2 rounded-t-[999px] rounded-b-[40px] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.32)_0%,rgba(99,102,241,0.18)_34%,rgba(99,102,241,0.08)_58%,transparent_78%)] blur-2xl"
          animate={{
            x: glow.active ? (glow.x - 50) * 1.6 : 0,
            opacity: glow.active ? 1 : 0.8,
          }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
        <div className="absolute left-1/2 top-[7.3rem] h-[3.75rem] w-[34rem] -translate-x-1/2 rounded-t-[999px] rounded-b-[32px] border border-[rgba(99,102,241,0.14)] bg-transparent opacity-80" />
        <div className="absolute left-1/2 top-[8.45rem] h-[1.9rem] w-[22rem] -translate-x-1/2 rounded-t-[999px] rounded-b-[24px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.66)_0%,rgba(255,255,255,0.18)_28%,transparent_74%)] blur-xl opacity-90" />
      </div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background: `radial-gradient(140% 120% at ${glow.x}% ${glow.y}%, rgba(99, 102, 241, 0.18), transparent 48%)`,
          opacity: glow.active ? 1 : 0.45,
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 overflow-hidden dark:hidden"
        animate={{ opacity: glow.active ? 1 : 0.75 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--footer-glow)]/30 to-transparent opacity-80" />
      <div className="pointer-events-none absolute left-0 top-10 h-40 w-px bg-gradient-to-b from-transparent via-[var(--footer-glow)]/20 to-transparent" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden dark:rounded-3xl">
        <FooterBackgroundGradient />
      </div>

      <div className="relative z-40 mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-12 pb-10 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[1.15fr_0.85fr_0.9fr_1fr] lg:gap-12 items-start">
          <div className="flex flex-col space-y-5 lg:pr-8">
            <Link href={MAIN_ROUTES.home} className="inline-flex items-center">
              <img
                src="/logo.png"
                alt="Trans-Venture"
                className="h-16 w-auto max-w-none object-contain block dark:hidden sm:h-[4.5rem]"
              />
              <img
                src="/logo-dark.png"
                alt="Trans-Venture"
                className="h-14 w-auto object-contain hidden dark:block sm:h-16"
              />
            </Link>
            <p className="max-w-sm text-[15px] leading-7 tracking-[-0.01em] text-[#020617]/80 sm:text-base dark:text-muted-foreground">
              Trans-Venture is a specialized growth and M&A advisory partner for
              B2B technology founders — GCC setup, exits, capital, and ecosystem
              alliances.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={MAIN_ROUTES.contact}
                className="inline-flex w-fit items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition hover:opacity-90"
              >
                Start a mandate
              </Link>
              <span className="inline-flex items-center rounded-full border border-border/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Mumbai, India
              </span>
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title} className="border-t border-border/60 pt-8 sm:border-0 sm:pt-0">
              <h4 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#020617] sm:text-sm dark:text-foreground/90">
                {section.title}
              </h4>
              <ul className="mt-5 space-y-3 sm:mt-6">
                {section.links.map((link) => (
                  <li key={link.label} className="relative w-fit">
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-[#020617]/72 transition-colors hover:text-[var(--footer-glow)] sm:text-base dark:text-muted-foreground"
                    >
                      <span className="h-px w-4 bg-border transition-all group-hover:w-6 group-hover:bg-[var(--footer-glow)]" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="border-t border-border/60 pt-8 sm:border-0 sm:pt-0">
            <h4 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#020617] sm:text-sm dark:text-foreground/90">
              Contact Us
            </h4>
            <ul className="mt-5 space-y-4 sm:mt-6">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                const inner = (
                  <span className="flex items-center space-x-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/70 bg-background/70 text-[var(--footer-glow)] shadow-[0_1px_0_rgba(255,255,255,0.6)] dark:bg-transparent dark:shadow-none">
                      <Icon className="size-[18px] shrink-0" />
                    </span>
                    <span className="text-[15px] font-medium tracking-[-0.01em] text-[#020617]/78 transition-colors hover:text-[var(--footer-glow)] sm:text-base dark:text-muted-foreground">
                      {item.text}
                    </span>
                  </span>
                );
                return (
                  <li key={i}>
                    {item.href ? (
                      <a href={item.href} className="block">
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </li>
                );
              })}
            </ul>
            <Link
              href={MAIN_ROUTES.contact}
              className="relative mt-6 inline-flex items-center text-[15px] font-semibold tracking-[-0.01em] text-[var(--footer-glow)]"
            >
              Live deal desk
              <span className="absolute -right-3 top-1.5 size-2 animate-pulse rounded-full bg-[var(--footer-glow)]" />
            </Link>
          </div>
        </div>

        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="flex flex-col gap-4 text-[15px] text-muted-foreground md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex justify-center space-x-6 sm:justify-start">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="transition-colors hover:text-[var(--footer-glow)]"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
          <p className="text-center text-[15px] tracking-[-0.01em] text-[#020617]/78 md:text-right dark:text-muted-foreground">
            &copy; {new Date().getFullYear()} Trans-Venture. All rights reserved.
          </p>
        </div>
      </div>

      <div className="pointer-events-auto relative z-50 -mt-16 hidden dark:block w-full overflow-visible px-4 pb-6 pt-4 lg:h-[22rem] lg:px-8">
        <TextHoverEffect text="Transventure" className="mx-auto max-w-[min(100%,1400px)]" />
      </div>
    </footer>
  );
}
