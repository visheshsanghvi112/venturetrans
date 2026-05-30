"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Sun, Moon, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MAIN_ROUTES, SOLUTION_ROUTES } from '@/src/lib/nav-config';

// ─── Nav config ───────────────────────────────────────────────────────────────

interface NavChild { name: string; href: string; desc: string }
interface NavItem  { name: string; href: string; children?: NavChild[] }

const NAV: NavItem[] = [
  {
    name: 'What We Do',
    href: MAIN_ROUTES.whatWeDo,
    children: [
      { name: 'M&A Advisory',      href: SOLUTION_ROUTES.maSeller, desc: 'Exit strategies and premium buyer mandates.' },
      { name: 'Growth Advisory',   href: SOLUTION_ROUTES.growth,   desc: 'Engineering scale for tech service firms.' },
      { name: 'Global Hubs (GCC)', href: SOLUTION_ROUTES.gcc,      desc: 'Building high-performance offshore units.' },
      { name: 'Fundraising',       href: SOLUTION_ROUTES.fundraising, desc: 'Capital access and IPO roadmap planning.' },
    ],
  },
  {
    name: 'Ecosystem',
    href: SOLUTION_ROUTES.ecosystem,
    children: [
      { name: 'Technical Stack',    href: SOLUTION_ROUTES.technology, desc: 'Architecting your modern delivery engine.' },
      { name: 'Global Alliances',   href: SOLUTION_ROUTES.ecosystem,  desc: 'Strategic network of hyperscalers and partners.' },
      { name: 'Staff Augmentation', href: SOLUTION_ROUTES.staffAug,   desc: 'Vetted top-tier talent on-demand.' },
    ],
  },
  { name: 'About',    href: MAIN_ROUTES.about },
  { name: 'Our Team', href: MAIN_ROUTES.team },
  { name: 'Insights', href: MAIN_ROUTES.blog },
  { name: 'Contact',  href: MAIN_ROUTES.contact },
];

// ─── Theme hook ───────────────────────────────────────────────────────────────

function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved === 'dark' || saved === 'light'
      ? (saved as 'light' | 'dark')
      : prefersDark ? 'dark' : 'light';
    setTheme(initial);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  return { theme, toggle: () => setTheme(t => t === 'light' ? 'dark' : 'light') };
}

// ─── Desktop dropdown ─────────────────────────────────────────────────────────

function Dropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isActive = (pathname ?? '').startsWith(item.href) || item.children?.some(c => pathname === c.href);

  return (
    <div
      ref={ref}
      className="h-full flex items-center relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className={`flex items-center gap-1 text-[13px] font-semibold tracking-wide transition-colors duration-200 relative group py-6 cursor-pointer ${
          isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        {item.name}
        <ChevronDown
          size={12}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
        <span className={`absolute bottom-2 left-0 h-px bg-accent transition-all duration-300 group-hover:w-full ${isActive ? 'w-full' : 'w-0'}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[480px] bg-background/98 backdrop-blur-2xl rounded-2xl shadow-[0_20px_60px_-8px_rgba(0,0,0,0.18)] p-5 border border-border z-50"
          >
            {/* Header */}
            <div className="mb-3 pb-2.5 border-b border-border flex items-center justify-between">
              <p className="type-eyebrow">Strategic Capabilities</p>
              <Link
                href={item.href}
                className="text-[11px] font-semibold text-accent hover:underline underline-offset-2 flex items-center gap-1"
              >
                View all <ArrowRight size={10} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {item.children!.map(child => (
                <Link
                  key={child.name}
                  href={child.href}
                  className="group/item p-3 rounded-xl hover:bg-secondary transition-all border border-transparent hover:border-border/60 flex flex-col gap-0.5"
                >
                  <span className="text-[13px] font-semibold text-foreground group-hover/item:text-accent transition-colors">
                    {child.name}
                  </span>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{child.desc}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main navbar ──────────────────────────────────────────────────────────────

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [expanded, setExpanded]       = useState<string | null>(null);
  const pathname = usePathname();
  const { theme, toggle }             = useTheme();

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile on route change
  useEffect(() => {
    setMobileOpen(false);
    setExpanded(null);
  }, [pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 h-16 md:h-20 flex items-center px-5 md:px-10 lg:px-14 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-2xl border-b border-border shadow-sm'
          : 'bg-background/75 backdrop-blur-xl border-b border-border/50'
      }`}>
        <nav className="w-full max-w-[1800px] mx-auto flex items-center justify-between h-full">

          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center relative z-[70]">
            <img src="/logo.png"      alt="Trans-Venture" className="h-14 w-auto object-contain block dark:hidden" />
            <img src="/logo-dark.png" alt="Trans-Venture" className="h-14 w-auto object-contain hidden dark:block" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9 h-full">
            {NAV.map(item =>
              item.children ? (
                <Dropdown key={item.name} item={item} />
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  prefetch={true}
                  className={`text-[13px] font-semibold tracking-wide transition-colors duration-200 relative group py-6 ${
                    pathname === item.href ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.name}
                  <span className={`absolute bottom-2 left-0 h-px bg-accent transition-all duration-300 group-hover:w-full ${pathname === item.href ? 'w-full' : 'w-0'}`} />
                </Link>
              )
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Theme toggle */}
            <motion.button
              onClick={toggle}
              aria-label="Toggle theme"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors cursor-pointer flex items-center justify-center overflow-hidden relative"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ y: -15, rotate: 90, opacity: 0 }}
                  animate={{ y: 0, rotate: 0, opacity: 1 }}
                  exit={{ y: 15, rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="flex items-center justify-center"
                >
                  {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
                </motion.div>
              </AnimatePresence>
            </motion.button>

            {/* CTA — hidden on very small screens */}
            <Link
              href={MAIN_ROUTES.contact}
              className="hidden sm:flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-[13px] font-semibold tracking-wide hover:opacity-90 transition-all group shadow-sm"
            >
              Inquire <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-lg text-foreground hover:bg-secondary transition-colors cursor-pointer"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile menu ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="lg:hidden fixed inset-0 top-0 z-40 bg-background flex flex-col"
          >
            {/* Mobile header */}
            <div className="flex items-center justify-between px-5 h-16 md:h-20 border-b border-border shrink-0">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <img src="/logo.png"      alt="Trans-Venture" className="h-14 w-auto object-contain block dark:hidden" />
                <img src="/logo-dark.png" alt="Trans-Venture" className="h-14 w-auto object-contain hidden dark:block" />
              </Link>
              <div className="flex items-center gap-2">
                <motion.button
                  onClick={toggle}
                  aria-label="Toggle theme"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors cursor-pointer flex items-center justify-center overflow-hidden relative"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={theme}
                      initial={{ y: -15, rotate: 90, opacity: 0 }}
                      animate={{ y: 0, rotate: 0, opacity: 1 }}
                      exit={{ y: 15, rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="flex items-center justify-center"
                    >
                      {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
                    </motion.div>
                  </AnimatePresence>
                </motion.button>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu"
                  className="p-2 rounded-lg text-foreground hover:bg-secondary transition-colors cursor-pointer">
                  <X size={22} />
                </button>
              </div>
            </div>

            {/* Nav links */}
            <div className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                >
                  {item.children ? (
                    <div>
                      {/* Expandable row */}
                      <button
                        onClick={() => setExpanded(e => e === item.name ? null : item.name)}
                        className="w-full flex items-center justify-between py-3.5 px-1 text-left border-b border-border/40 cursor-pointer"
                      >
                        <span className={`text-[15px] font-semibold ${expanded === item.name ? 'text-accent' : 'text-foreground'}`}>
                          {item.name}
                        </span>
                        <ChevronDown
                          size={16}
                          className={`text-muted-foreground transition-transform duration-200 ${expanded === item.name ? 'rotate-180 text-accent' : ''}`}
                        />
                      </button>

                      {/* Children */}
                      <AnimatePresence initial={false}>
                        {expanded === item.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="py-2 pl-3 space-y-0.5">
                              {/* Parent link */}
                              <Link
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-2 py-2.5 px-3 rounded-xl text-[13px] font-semibold text-accent hover:bg-secondary transition-colors"
                              >
                                View all {item.name} <ArrowRight size={12} />
                              </Link>
                              {item.children.map(child => (
                                <Link
                                  key={child.name}
                                  href={child.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={`flex flex-col py-2.5 px-3 rounded-xl transition-colors hover:bg-secondary ${
                                    pathname === child.href ? 'bg-secondary' : ''
                                  }`}
                                >
                                  <span className="text-[13px] font-semibold text-foreground">{child.name}</span>
                                  <span className="text-[11px] text-muted-foreground mt-0.5">{child.desc}</span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-3.5 px-1 text-[15px] font-semibold border-b border-border/40 transition-colors ${
                        pathname === item.href ? 'text-accent' : 'text-foreground hover:text-accent'
                      }`}
                    >
                      {item.name}
                      <ArrowRight size={14} className="text-muted-foreground" />
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="px-5 py-6 border-t border-border shrink-0">
              <Link
                href={MAIN_ROUTES.contact}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold text-[15px] hover:opacity-90 transition-opacity"
              >
                Start an inquiry <ArrowRight size={16} />
              </Link>
              <p className="text-center text-[11px] text-muted-foreground mt-3 font-mono">
                Mumbai · London · Singapore
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
