"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  name: string;
  href: string;
  children?: { name: string; href: string; desc: string }[];
}

const navConfig: NavItem[] = [
  { 
    name: 'What We Do', 
    href: '/what-we-do',
    children: [
      { name: 'Merger & Acquisitions', href: '/solutions/merger-acquisitions-seller', desc: 'Exit strategies and premium buyer mandates.' },
      { name: 'Growth Advisory', href: '/solutions/growth-advisory', desc: 'Engineering scale for tech service firms.' },
      { name: 'Global Hubs (GCC)', href: '/solutions/gcc-setup', desc: 'Building high-performance offshore units.' },
      { name: 'Fundraising', href: '/solutions/fundraising-ipo', desc: 'Capital access and IPO roadmap planning.' }
    ]
  },
  { 
    name: 'Ecosystem', 
    href: '/solutions/ecosystem',
    children: [
      { name: 'Technical Stack', href: '/solutions/technology', desc: 'Architecting your modern delivery engine.' },
      { name: 'Global Alliances', href: '/solutions/ecosystem', desc: 'Strategic network of hyperscalers and partners.' },
      { name: 'Staff Augmentation', href: '/solutions/staff-augmentation', desc: 'Vetted top-tier talent on-demand.' }
    ]
  },
  { name: 'About', href: '/about-us' },
  { name: 'Insights', href: '/blog' },
  { name: 'Contact', href: '/contact-us' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  // Corporate light/dark state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-16 md:h-20 flex items-center px-6 md:px-12 lg:px-16
        ${isScrolled 
          ? 'bg-background/92 backdrop-blur-2xl border-b border-border shadow-sm' 
          : 'bg-background/72 backdrop-blur-xl border-b border-border/60'}`}
    >
      <nav className="w-full max-w-[1800px] mx-auto flex justify-between items-center h-full">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center group shrink-0 relative z-[70] py-1">
          {/* Light mode logo */}
          <img 
            src="/logo.png" 
            alt="Trans-Venture Logo" 
            className="h-10 md:h-12 object-contain w-auto transition-transform duration-500 group-hover:scale-[1.01] block dark:hidden" 
          />
          {/* Dark mode logo */}
          <img 
            src="/logo-dark.png" 
            alt="Trans-Venture Logo" 
            className="h-10 md:h-12 object-contain w-auto transition-transform duration-500 group-hover:scale-[1.01] hidden dark:block" 
          />
        </Link>

        {/* Center: Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10 h-full">
          {navConfig.map((item) => (
            <div 
              key={item.name} 
              className="h-full flex items-center relative"
              onMouseEnter={() => setActiveDropdown(item.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className={`
                  text-[13px] font-semibold tracking-wide transition-colors duration-200 relative group py-6
                  ${pathname === item.href 
                    ? 'text-primary' 
                    : 'text-muted-foreground hover:text-foreground'}
                `}
              >
                {item.name}
                <span className={`absolute bottom-2 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full ${pathname === item.href ? 'w-full' : ''}`} />
              </Link>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {item.children && activeDropdown === item.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-[80%] left-1/2 -translate-x-1/2 w-[540px] bg-background/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 grid grid-cols-2 gap-3 border border-border"
                  >
                    <div className="col-span-2 mb-2 pb-2 border-b border-border">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">Strategic Capabilities</h4>
                    </div>
                    {item.children.map((child) => (
                      <Link 
                        key={child.name} 
                        href={child.href}
                        className="group/item p-3.5 rounded-xl hover:bg-secondary transition-all border border-transparent hover:border-border flex flex-col gap-1"
                      >
                        <span className="text-sm font-bold text-foreground group-hover/item:text-primary transition-colors">{child.name}</span>
                        <p className="text-[11px] text-muted-foreground font-medium leading-relaxed">{child.desc}</p>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Right: CTA & Theme Switcher */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme} 
            className="hidden md:flex p-2.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-all shrink-0 items-center justify-center cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <Link
            href="/contact-us"
            className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-[13px] font-semibold tracking-wide hover:opacity-90 transition-all group cursor-pointer shadow-sm"
          >
            Inquire <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <button
            className="lg:hidden text-foreground p-2 hover:bg-secondary rounded-lg transition-colors cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1 }}
            className="lg:hidden fixed inset-0 bg-background z-[60] flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="space-y-8 mb-12">
              {navConfig.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-4xl font-display font-medium text-foreground hover:text-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            
            <Link 
              href="/contact-us"
              className="w-full max-w-xs bg-primary text-primary-foreground py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Inquire Now <ArrowRight size={20} />
            </Link>
            
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-8 text-foreground p-2"
            >
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
