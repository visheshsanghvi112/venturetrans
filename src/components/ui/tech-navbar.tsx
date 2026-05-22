"use client";

import React from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  ChevronRight,
  Code2,
  Globe2,
  Handshake,
  Landmark,
  Layers,
  Moon,
  Newspaper,
  Plug,
  Search,
  Shield,
  Sun,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { MenuToggleIcon } from "@/src/components/ui/menu-toggle-icon";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/src/components/ui/navigation-menu";
import { cn } from "@/src/lib/utils";
import { MAIN_ROUTES, SOLUTION_ROUTES } from "@/src/lib/nav-config";

type BadgeVariant = "new" | "popular" | "beta";

type MegaItem = {
  title: string;
  href: string;
  description: string;
  icon: LucideIcon;
  badge?: BadgeVariant;
};

type MegaColumn = {
  label: string;
  items: MegaItem[];
};

const badgeStyles: Record<BadgeVariant, string> = {
  new: "bg-accent/10 text-accent",
  popular: "bg-success/15 text-success",
  beta: "bg-accent-tertiary/15 text-accent-tertiary",
};

function NavBadge({ variant }: { variant: BadgeVariant }) {
  const labels = { new: "New", popular: "Popular", beta: "Beta" };
  return (
    <span
      className={cn(
        "rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide font-mono",
        badgeStyles[variant],
      )}
    >
      {labels[variant]}
    </span>
  );
}

function MegaMenuItem({ item }: { item: MegaItem }) {
  const Icon = item.icon;
  return (
    <NavigationMenuLink asChild>
      <Link
        href={item.href}
        className="group flex gap-3 rounded-xl border border-transparent p-3 transition hover:border-border hover:bg-secondary/80"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background shadow-sm">
          <Icon className="size-[18px] text-accent" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground group-hover:text-accent">
              {item.title}
            </span>
            {item.badge && <NavBadge variant={item.badge} />}
          </span>
          <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
            {item.description}
          </span>
        </span>
      </Link>
    </NavigationMenuLink>
  );
}

function MegaMenuGrid({ columns }: { columns: MegaColumn[] }) {
  return (
    <div
      className={cn(
        "grid gap-6 p-5",
        columns.length === 3 ? "grid-cols-3" : "grid-cols-2",
      )}
    >
      {columns.map((col) => (
        <div key={col.label}>
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground font-mono">
            {col.label}
          </p>
          <ul className="space-y-1">
            {col.items.map((item) => (
              <li key={item.title}>
                <MegaMenuItem item={item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function MegaMenuFooter({
  links,
  ctaHref,
  ctaLabel,
}: {
  links: { label: string; href: string }[];
  ctaHref: string;
  ctaLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-secondary/40 px-5 py-3">
      <div className="flex flex-wrap gap-4">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-xs font-medium text-muted-foreground transition hover:text-accent"
          >
            {link.label}
          </Link>
        ))}
      </div>
      <Link
        href={ctaHref}
        className="inline-flex items-center gap-1 rounded-full border border-accent/40 px-4 py-1.5 text-xs font-semibold text-accent transition hover:bg-accent/10"
      >
        {ctaLabel}
        <ChevronRight className="size-3" />
      </Link>
    </div>
  );
}

const mandateColumns: MegaColumn[] = [
  {
    label: "M&A Mandates",
    items: [
      {
        title: "Buyer Advisory",
        href: SOLUTION_ROUTES.maBuyer,
        description: "Identify and acquire strategic tech assets.",
        icon: Search,
        badge: "popular",
      },
      {
        title: "Seller Exits",
        href: SOLUTION_ROUTES.maSeller,
        description: "Premium processes for founder-led exits.",
        icon: Briefcase,
      },
      {
        title: "What We Do",
        href: MAIN_ROUTES.whatWeDo,
        description: "Full capability map and mandates.",
        icon: Layers,
      },
    ],
  },
  {
    label: "Growth & Capital",
    items: [
      {
        title: "Growth Advisory",
        href: SOLUTION_ROUTES.growth,
        description: "Scale operations for 10x market impact.",
        icon: TrendingUp,
        badge: "new",
      },
      {
        title: "Fundraising & IPO",
        href: SOLUTION_ROUTES.fundraising,
        description: "Capital access and listing readiness.",
        icon: Landmark,
      },
      {
        title: "GCC Setup",
        href: SOLUTION_ROUTES.gcc,
        description: "Offshore hubs with regulatory support.",
        icon: Building2,
      },
    ],
  },
  {
    label: "Advisory Programs",
    items: [
      {
        title: "About Us",
        href: MAIN_ROUTES.about,
        description: "Firm story and positioning.",
        icon: Shield,
      },
      {
        title: "Pitch Diagnostics",
        href: "/#pitch-ai",
        description: "AI-assisted transaction readiness.",
        icon: Brain,
        badge: "beta",
      },
      {
        title: "Contact Desk",
        href: MAIN_ROUTES.contact,
        description: "Speak with the transaction team.",
        icon: Handshake,
      },
    ],
  },
];

const integrationCategories: MegaColumn[] = [
  {
    label: "Platforms",
    items: [
      {
        title: "Technology Stack",
        href: SOLUTION_ROUTES.technology,
        description: "Cloud, data, and enterprise architecture.",
        icon: Code2,
        badge: "popular",
      },
      {
        title: "Partner Network",
        href: SOLUTION_ROUTES.ecosystem,
        description: "Hyperscaler and OEM alliances.",
        icon: Plug,
      },
    ],
  },
  {
    label: "Delivery",
    items: [
      {
        title: "Staff Augmentation",
        href: SOLUTION_ROUTES.staffAug,
        description: "Vetted engineering talent on demand.",
        icon: Users,
      },
      {
        title: "Global Alliances",
        href: SOLUTION_ROUTES.ecosystem,
        description: "Cross-border GTM partnerships.",
        icon: Globe2,
      },
    ],
  },
];

const solutionQuickLinks = [
  { title: "Buyer M&A", href: SOLUTION_ROUTES.maBuyer, icon: Search },
  { title: "Seller Exit", href: SOLUTION_ROUTES.maSeller, icon: Briefcase },
  { title: "Growth", href: SOLUTION_ROUTES.growth, icon: TrendingUp },
  { title: "GCC", href: SOLUTION_ROUTES.gcc, icon: Building2 },
  { title: "Fundraising", href: SOLUTION_ROUTES.fundraising, icon: Landmark },
];

export function TechNavbar() {
  const [open, setOpen] = React.useState(false);
  const [mobileSection, setMobileSection] = React.useState<string | null>("mandates");
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const scrolled = useScroll(12);

  React.useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark =
      saved === "dark" ||
      (saved !== "light" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    setTheme(isDark ? "dark" : "light");
  }, []);

  React.useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === "dark";
    root.classList.toggle("dark", isDark);
    root.style.colorScheme = isDark ? "dark" : "light";
    localStorage.setItem("theme", theme);
  }, [theme]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/95 shadow-sm backdrop-blur-xl"
          : "border-b border-border/60 bg-background/80 backdrop-blur-md",
      )}
    >
      <nav className="mx-auto flex h-[4.25rem] w-full max-w-[1500px] items-center justify-between gap-4 px-4 md:px-8 lg:px-12">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-lg p-1 transition hover:bg-secondary/80"
          onClick={() => setOpen(false)}
        >
          {/* Light mode logo */}
          <img
            src="/logo.png"
            alt="Trans-Venture"
            className="h-11 w-auto object-contain sm:h-12 md:h-14 block dark:hidden"
          />
          {/* Dark mode logo */}
          <img
            src="/logo-dark.png"
            alt="Trans-Venture"
            className="h-11 w-auto object-contain sm:h-12 md:h-14 hidden dark:block"
          />
        </Link>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList className="gap-0.5">
            <NavigationMenuItem>
              <NavigationMenuTrigger className="rounded-full bg-transparent px-4 font-medium data-[state=open]:bg-accent/10 data-[state=open]:text-accent">
                What We Do
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[min(920px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-popover shadow-xl">
                  <MegaMenuGrid columns={mandateColumns} />
                  <MegaMenuFooter
                    links={[
                      { label: "All Services", href: MAIN_ROUTES.whatWeDo },
                      { label: "Insights", href: MAIN_ROUTES.blog },
                      { label: "Contact", href: MAIN_ROUTES.contact },
                    ]}
                    ctaHref={MAIN_ROUTES.whatWeDo}
                    ctaLabel="See all mandates"
                  />
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="rounded-full bg-transparent px-4 font-medium data-[state=open]:bg-accent/10 data-[state=open]:text-accent">
                Solutions
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[min(760px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-popover shadow-xl">
                  <div className="grid md:grid-cols-[1.2fr_1fr]">
                    {/* Featured Mandate - Hero Card */}
                    <div className="border-b border-border/50 p-7 md:border-b-0 md:border-r md:border-r-border/50">
                      <div className="mb-6">
                        <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent mb-4">
                          Featured Mandate
                        </span>
                      </div>
                      <Link
                        href={SOLUTION_ROUTES.maSeller}
                        className="group block rounded-xl border border-border/60 bg-gradient-to-br from-accent/5 via-background to-accent/5 p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <span className="inline-block px-2.5 py-1 rounded-md bg-accent/15 text-[11px] font-semibold text-accent">
                            Exit Advisory
                          </span>
                          <ArrowRight className="size-4 text-accent opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                        </div>
                        <h3 className="text-[19px] font-semibold text-foreground leading-snug mb-3 group-hover:text-accent transition-colors">
                          Founder-led sell-side mandates
                        </h3>
                        <p className="text-[13px] leading-relaxed text-muted-foreground font-normal">
                          Structured processes with strategic buyers across NA and EU private equity.
                        </p>
                      </Link>
                      
                      {/* Quick Access Pills */}
                      <div className="mt-6 pt-6 border-t border-border/30">
                        <p className="text-[11px] font-medium text-muted-foreground mb-3">Quick Access</p>
                        <div className="flex flex-wrap gap-2">
                          {solutionQuickLinks.slice(0, 3).map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-background/40 px-3 py-1.5 text-[12px] font-medium transition-all hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
                            >
                              <item.icon className="size-3.5" />
                              {item.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Stats Panel - Editorial Style */}
                    <div className="p-7 bg-gradient-to-br from-secondary/20 to-transparent">
                      <p className="text-[11px] font-semibold text-muted-foreground mb-6 tracking-wide">
                        Track Record
                      </p>
                      <div className="space-y-6">
                        {[
                          { label: "Active mandates", value: "50+", sub: "Completed transactions" },
                          { label: "GCC seats scaled", value: "5K+", sub: "Offshore deployment" },
                          { label: "Capital pipeline", value: "$500M", sub: "Institutional access" },
                          { label: "EBITDA multiples", value: "10–14x", sub: "Promoter exits" },
                        ].map((stat, idx) => (
                          <div key={stat.label} className="group">
                            <div className="flex items-baseline gap-3 mb-1">
                              <p className="text-[28px] font-bold text-foreground leading-none group-hover:text-accent transition-colors">
                                {stat.value}
                              </p>
                              <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
                                {stat.label}
                              </p>
                            </div>
                            <p className="text-[12px] text-muted-foreground/70 font-normal pl-0.5">
                              {stat.sub}
                            </p>
                            {idx < 3 && <div className="mt-6 h-px bg-gradient-to-r from-border/40 to-transparent" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Navigation */}
                  <div className="border-t border-border/40 bg-secondary/10 backdrop-blur-sm">
                    <div className="px-7 py-4 flex items-center justify-between">
                      <div className="flex gap-4">
                        <Link
                          href={SOLUTION_ROUTES.growth}
                          className="text-[12px] font-medium text-muted-foreground hover:text-accent transition-colors"
                        >
                          Growth playbook
                        </Link>
                        <Link
                          href={SOLUTION_ROUTES.gcc}
                          className="text-[12px] font-medium text-muted-foreground hover:text-accent transition-colors"
                        >
                          GCC blueprint
                        </Link>
                      </div>
                      <Link
                        href={MAIN_ROUTES.contact}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-4 py-2 text-[12px] font-semibold text-accent transition-all hover:bg-accent/15"
                      >
                        Start a mandate
                        <ChevronRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="rounded-full bg-transparent px-4 font-medium data-[state=open]:bg-accent/10 data-[state=open]:text-accent">
                Integrations
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[min(640px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-popover shadow-xl">
                  <MegaMenuGrid columns={integrationCategories} />
                  <MegaMenuFooter
                    links={[
                      { label: "Ecosystem map", href: SOLUTION_ROUTES.ecosystem },
                      { label: "Technology", href: SOLUTION_ROUTES.technology },
                      { label: "Staff Aug.", href: SOLUTION_ROUTES.staffAug },
                    ]}
                    ctaHref={SOLUTION_ROUTES.ecosystem}
                    ctaLabel="View partner network"
                  />
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="rounded-full bg-transparent px-4 font-medium data-[state=open]:bg-accent/10 data-[state=open]:text-accent">
                Company
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[min(560px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-popover shadow-xl">
                  <div className="grid grid-cols-2 gap-2 p-4">
                    {[
                      { title: "About Us", href: MAIN_ROUTES.about, icon: Shield, desc: "Our story and positioning" },
                      { title: "Our Team", href: MAIN_ROUTES.team, icon: Users, desc: "Advisors and deal desk" },
                      { title: "What We Do", href: MAIN_ROUTES.whatWeDo, icon: Workflow, desc: "Services and mandates" },
                      { title: "Insights", href: MAIN_ROUTES.blog, icon: Newspaper, desc: "Market notes and playbooks" },
                      { title: "Contact", href: MAIN_ROUTES.contact, icon: Handshake, desc: "Start a conversation" },
                    ].map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="flex gap-3 rounded-xl border border-border p-4 transition hover:border-accent/30 hover:bg-secondary/60"
                      >
                        <item.icon className="size-5 shrink-0 text-accent" />
                        <span>
                          <span className="block text-sm font-semibold">{item.title}</span>
                          <span className="text-xs text-muted-foreground">{item.desc}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="border-t border-border bg-secondary/30 px-4 py-3">
                    <Link
                      href={MAIN_ROUTES.blog}
                      className="flex items-center justify-between rounded-lg p-2 transition hover:bg-background/80"
                    >
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <BookOpen className="size-4 text-accent" />
                        Latest from insights
                      </span>
                      <ChevronRight className="size-4 text-muted-foreground" />
                    </Link>
                  </div>
                  <MegaMenuFooter
                    links={[{ label: "Deal desk", href: MAIN_ROUTES.contact }]}
                    ctaHref={MAIN_ROUTES.about}
                    ctaLabel="Meet the firm"
                  />
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href={MAIN_ROUTES.blog}
                  className="rounded-full px-4 py-2 text-sm font-medium transition hover:bg-secondary"
                >
                  Insights
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href={MAIN_ROUTES.contact}
                  className="rounded-full px-4 py-2 text-sm font-medium transition hover:bg-secondary"
                >
                  Contact
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </button>
          <Button
            asChild
            className="rounded-full bg-accent px-5 font-semibold text-accent-foreground shadow-sm hover:bg-accent/90"
          >
            <Link href={MAIN_ROUTES.contact}>
              Get Started
              <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
        </div>

        <Button
          size="icon"
          variant="outline"
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <MenuToggleIcon open={open} className="size-5" />
        </Button>
      </nav>

      <MobileNav
        open={open}
        theme={theme}
        onThemeToggle={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        mobileSection={mobileSection}
        setMobileSection={setMobileSection}
        onClose={() => setOpen(false)}
      />
    </header>
  );
}

function MobileNav({
  open,
  theme,
  onThemeToggle,
  mobileSection,
  setMobileSection,
  onClose,
}: {
  open: boolean;
  theme: "light" | "dark";
  onThemeToggle: () => void;
  mobileSection: string | null;
  setMobileSection: (s: string | null) => void;
  onClose: () => void;
}) {
  if (!open || typeof window === "undefined") return null;

  const sections = [
    { id: "mandates", label: "What We Do", columns: mandateColumns },
    {
      id: "solutions",
      label: "Solutions",
      columns: [
        {
          label: "All mandates",
          items: solutionQuickLinks.map((s) => ({
            title: s.title,
            href: s.href,
            description: "View mandate details",
            icon: s.icon,
          })),
        },
      ],
    },
    { id: "integrations", label: "Integrations", columns: integrationCategories },
  ];

  return createPortal(
    <div className="fixed inset-0 top-[4.25rem] z-40 flex flex-col bg-background lg:hidden overflow-hidden">
      <div className="flex gap-1.5 border-b border-border px-3 py-2.5 overflow-x-auto">
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setMobileSection(mobileSection === s.id ? null : s.id)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition whitespace-nowrap shrink-0",
              mobileSection === s.id
                ? "bg-accent/10 text-accent"
                : "bg-secondary text-muted-foreground",
            )}
          >
            {s.label}
          </button>
        ))}
        <button
          type="button"
          onClick={onThemeToggle}
          className="ml-auto flex size-8 shrink-0 items-center justify-center rounded-full border border-border"
        >
          {theme === "light" ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3">{sections
          .filter((s) => mobileSection === s.id)
          .map((s) => (
            <div key={s.id} className="space-y-4">
              {s.columns.map((col) => (
                <div key={col.label}>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground font-mono">
                    {col.label}
                  </p>
                  <ul className="space-y-1">
                    {col.items.map((item) => (
                      <li key={item.title}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="flex items-center gap-2.5 rounded-lg border border-border p-2.5 hover:bg-secondary"
                        >
                          <item.icon className="size-4 shrink-0 text-accent" />
                          <span className="text-sm font-medium">{item.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}

        <div className="mt-4 space-y-1.5 border-t border-border pt-4">
          {[
            { label: "What We Do", href: MAIN_ROUTES.whatWeDo, icon: Workflow },
            { label: "About", href: MAIN_ROUTES.about, icon: Shield },
            { label: "Team", href: MAIN_ROUTES.team, icon: Users },
            { label: "Insights", href: MAIN_ROUTES.blog, icon: BarChart3 },
            { label: "Contact", href: MAIN_ROUTES.contact, icon: Handshake },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="flex items-center gap-2.5 rounded-lg p-2.5 text-sm font-medium hover:bg-secondary"
            >
              <link.icon className="size-4 text-accent" />
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-border p-3">
        <Button asChild className="w-full rounded-full bg-accent text-accent-foreground h-10">
          <Link href={MAIN_ROUTES.contact} onClick={onClose}>
            Get Started
          </Link>
        </Button>
      </div>
    </div>,
    document.body,
  );
}

function useScroll(threshold: number) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export default TechNavbar;
