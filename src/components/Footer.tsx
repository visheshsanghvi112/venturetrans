"use client";

import React from "react";
import { Globe, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Link from "next/link";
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
  return (
    <footer className="relative m-6 mb-8 h-fit overflow-visible rounded-3xl border border-border bg-card/95 text-foreground shadow-[var(--shadow-soft)] backdrop-blur-xl md:m-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
        <FooterBackgroundGradient />
      </div>

      <div className="relative z-40 mx-auto max-w-7xl p-10 sm:p-12 md:p-14">
        <div className="grid grid-cols-1 gap-12 pb-4 md:grid-cols-2 md:gap-10 lg:grid-cols-4 lg:gap-14">
          <div className="flex flex-col space-y-4">
            <Link href={MAIN_ROUTES.home} className="inline-flex items-center">
              {/* Light mode logo */}
              <img
                src="/logo.png"
                alt="Trans-Venture"
                className="h-14 w-auto object-contain sm:h-16 md:h-[4.25rem] block dark:hidden"
              />
              {/* Dark mode logo */}
              <img
                src="/logo-dark.png"
                alt="Trans-Venture"
                className="h-14 w-auto object-contain sm:h-16 md:h-[4.25rem] hidden dark:block"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Trans-Venture is a specialized growth and M&A advisory partner for
              B2B technology founders — GCC setup, exits, capital, and ecosystem
              alliances.
            </p>
            <Link
              href={MAIN_ROUTES.contact}
              className="inline-flex w-fit items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition hover:opacity-90"
            >
              Start a mandate
            </Link>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-display text-lg font-semibold text-foreground">
                {section.title}
              </h4>
              <ul className="mt-6 space-y-3">
                {section.links.map((link) => (
                  <li key={link.label} className="relative w-fit">
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-[var(--footer-glow)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-lg font-semibold text-foreground">
              Contact Us
            </h4>
            <ul className="mt-6 space-y-4">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                const inner = (
                  <span className="flex items-center space-x-3">
                    <Icon className="size-[18px] shrink-0 text-[var(--footer-glow)]" />
                    <span className="text-sm text-muted-foreground transition-colors hover:text-[var(--footer-glow)]">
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
              className="relative mt-6 inline-flex items-center text-sm font-semibold text-[var(--footer-glow)]"
            >
              Live deal desk
              <span className="absolute -right-3 top-1.5 size-2 animate-pulse rounded-full bg-[var(--footer-glow)]" />
            </Link>
          </div>
        </div>

        <hr className="my-8 border-t border-border" />

        <div className="flex flex-col space-y-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:space-y-0">
          <div className="flex space-x-6">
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
          <p className="text-center md:text-right">
            &copy; {new Date().getFullYear()} Trans-Venture. All rights reserved.
          </p>
        </div>
      </div>

      <div className="pointer-events-auto relative z-50 -mt-16 hidden w-full overflow-visible px-4 pb-6 pt-4 lg:block lg:h-[22rem] lg:px-8">
        <TextHoverEffect text="Transventure" className="mx-auto max-w-[min(100%,1400px)]" />
      </div>
    </footer>
  );
}
