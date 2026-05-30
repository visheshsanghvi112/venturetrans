"use client";

import React from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import {
  BarChart,
  Briefcase,
  Building2,
  CodeIcon,
  GlobeIcon,
  Handshake,
  Landmark,
  LayersIcon,
  LucideIcon,
  Newspaper,
  PlugIcon,
  Rocket,
  Search,
  Shield,
  TrendingUp,
  Users,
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

type LinkItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
};

export function Header() {
  const [open, setOpen] = React.useState(false);
  const scrolled = useScroll(10);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent transition-all duration-300",
        scrolled
          ? "border-border bg-background/90 shadow-sm backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
          : "bg-background/72 backdrop-blur-md",
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-5">
          <Link
            href="/"
            className="flex items-center rounded-md p-1.5 transition hover:bg-secondary"
            onClick={() => setOpen(false)}
          >
            <img
              src="/logo.png"
              alt="Trans-Venture Logo"
              className="h-14 w-auto object-contain block dark:hidden"
            />
            <img
              src="/logo-dark.png"
              alt="Trans-Venture Logo"
              className="h-14 w-auto object-contain hidden dark:block"
            />
          </Link>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">
                  What We Do
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-background p-1 pr-1.5">
                  <ul className="grid w-[620px] grid-cols-2 gap-2 rounded-md border bg-popover p-2 shadow">
                    {solutionLinks.map((item) => (
                      <li key={item.title}>
                        <ListItem {...item} />
                      </li>
                    ))}
                  </ul>
                  <div className="p-2">
                    <p className="text-sm text-muted-foreground">
                      Exploring a mandate?{" "}
                      <Link
                        href="/contact-us"
                        className="font-medium text-foreground hover:underline"
                      >
                        Speak with the deal desk
                      </Link>
                    </p>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">
                  Ecosystem
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-background p-1 pr-1.5 pb-1.5">
                  <div className="grid w-[620px] grid-cols-2 gap-2">
                    <ul className="space-y-2 rounded-md border bg-popover p-2 shadow">
                      {ecosystemLinks.map((item) => (
                        <li key={item.title}>
                          <ListItem {...item} />
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-2 p-3">
                      {companyLinks.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="flex flex-row items-center gap-x-2 rounded-md p-2 transition hover:bg-secondary"
                            >
                              <item.icon className="size-4 text-foreground" />
                              <span className="font-medium">{item.title}</span>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuLink asChild>
                <Link
                  href="/about-us"
                  className="rounded-md px-4 py-2 text-sm font-medium transition hover:bg-secondary"
                >
                  About
                </Link>
              </NavigationMenuLink>
              <NavigationMenuLink asChild>
                <Link
                  href="/blog"
                  className="rounded-md px-4 py-2 text-sm font-medium transition hover:bg-secondary"
                >
                  Insights
                </Link>
              </NavigationMenuLink>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="outline" asChild>
            <Link href="/what-we-do">Services</Link>
          </Button>
          <Button asChild>
            <Link href="/contact-us">Start a Mandate</Link>
          </Button>
        </div>

        <Button
          size="icon"
          variant="outline"
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          <MenuToggleIcon open={open} className="size-5" duration={300} />
        </Button>
      </nav>

      <MobileMenu
        open={open}
        className="flex flex-col justify-between gap-6 overflow-y-auto"
      >
        <div className="flex w-full flex-col gap-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
            What We Do
          </span>
          {solutionLinks.map((link) => (
            <ListItem
              key={link.title}
              {...link}
              onClick={() => setOpen(false)}
            />
          ))}
          <span className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
            Ecosystem
          </span>
          {ecosystemLinks.map((link) => (
            <ListItem
              key={link.title}
              {...link}
              onClick={() => setOpen(false)}
            />
          ))}
          <span className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
            Company
          </span>
          {companyLinks.map((link) => (
            <ListItem
              key={link.title}
              {...link}
              onClick={() => setOpen(false)}
            />
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <Button variant="outline" className="w-full bg-transparent" asChild>
            <Link href="/what-we-do" onClick={() => setOpen(false)}>
              Services
            </Link>
          </Button>
          <Button className="w-full" asChild>
            <Link href="/contact-us" onClick={() => setOpen(false)}>
              Start a Mandate
            </Link>
          </Button>
        </div>
      </MobileMenu>
    </header>
  );
}

type MobileMenuProps = React.ComponentProps<"div"> & {
  open: boolean;
};

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
  if (!open || typeof window === "undefined") return null;

  return createPortal(
    <div
      id="mobile-menu"
      className={cn(
        "fixed bottom-0 left-0 right-0 top-16 z-40 flex flex-col overflow-hidden border-y border-border bg-background/95 backdrop-blur-xl md:hidden supports-[backdrop-filter]:bg-background/80",
      )}
    >
      <div
        data-slot={open ? "open" : "closed"}
        className={cn(
          "size-full p-4 data-[slot=open]:animate-in data-[slot=open]:zoom-in-97",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

function ListItem({
  title,
  description,
  icon: Icon,
  className,
  href,
  ...props
}: React.ComponentProps<typeof NavigationMenuLink> & LinkItem) {
  return (
    <NavigationMenuLink
      className={cn(
        "flex w-full flex-row gap-x-3 rounded-sm p-2 transition hover:bg-secondary hover:text-foreground focus:bg-secondary focus:text-foreground data-[active=true]:bg-secondary data-[active=true]:text-foreground",
        className,
      )}
      {...props}
      asChild
    >
      <Link href={href}>
        <div className="flex aspect-square size-12 items-center justify-center rounded-md border bg-background/70 shadow-sm">
          <Icon className="size-5 text-foreground" />
        </div>
        <div className="flex flex-col items-start justify-center">
          <span className="font-medium">{title}</span>
          {description && (
            <span className="text-xs leading-relaxed text-muted-foreground">
              {description}
            </span>
          )}
        </div>
      </Link>
    </NavigationMenuLink>
  );
}

const solutionLinks: LinkItem[] = [
  {
    title: "M&A Advisory - Buyer",
    href: "/solutions/merger-acquisitions-buyer",
    description: "Identify, evaluate, and acquire strategic tech assets.",
    icon: Search,
  },
  {
    title: "M&A Advisory - Seller",
    href: "/solutions/merger-acquisitions-seller",
    description: "Design founder exits and premium buyer processes.",
    icon: Briefcase,
  },
  {
    title: "Growth Advisory",
    href: "/solutions/growth-advisory",
    description: "Scale operations, pipeline, and market expansion.",
    icon: TrendingUp,
  },
  {
    title: "Global Capability Centers",
    href: "/solutions/gcc-setup",
    description: "Build offshore hubs with execution discipline.",
    icon: Building2,
  },
  {
    title: "Fundraising & IPO",
    href: "/solutions/fundraising-ipo",
    description: "Prepare capital access and public-market readiness.",
    icon: Landmark,
  },
  {
    title: "What We Do",
    href: "/what-we-do",
    description: "View the full advisory capability map.",
    icon: LayersIcon,
  },
];

const ecosystemLinks: LinkItem[] = [
  {
    title: "Technology Stack",
    href: "/solutions/technology",
    description: "Enterprise platforms, data systems, and cloud alliances.",
    icon: CodeIcon,
  },
  {
    title: "Partner Network",
    href: "/solutions/ecosystem",
    description: "Hyperscaler, OEM, and integration ecosystems.",
    icon: PlugIcon,
  },
  {
    title: "Staff Augmentation",
    href: "/solutions/staff-augmentation",
    description: "Vetted talent for growth and delivery demands.",
    icon: Users,
  },
  {
    title: "Global Alliances",
    href: "/solutions/ecosystem",
    description: "Cross-border GTM and co-delivery partnerships.",
    icon: Handshake,
  },
];

const companyLinks: LinkItem[] = [
  {
    title: "About Us",
    href: "/about-us",
    icon: Shield,
  },
  {
    title: "Our Team",
    href: "/our-team",
    icon: Users,
  },
  {
    title: "Insights",
    href: "/blog",
    icon: Newspaper,
  },
  {
    title: "Contact",
    href: "/contact-us",
    icon: Rocket,
  },
  {
    title: "Platform",
    href: "/solutions/ecosystem",
    icon: GlobeIcon,
  },
  {
    title: "Performance",
    href: "/solutions/growth-advisory",
    icon: BarChart,
  },
];

function useScroll(threshold: number) {
  const [scrolled, setScrolled] = React.useState(false);

  const onScroll = React.useCallback(() => {
    setScrolled(window.scrollY > threshold);
  }, [threshold]);

  React.useEffect(() => {
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  return scrolled;
}
