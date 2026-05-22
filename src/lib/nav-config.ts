/** Canonical routes — keep navbar, footer, and App.tsx in sync */

export const MAIN_ROUTES = {
  home: "/",
  whatWeDo: "/what-we-do",
  about: "/about-us",
  team: "/our-team",
  blog: "/blog",
  contact: "/contact-us",
} as const;

export const SOLUTION_ROUTES = {
  maBuyer: "/solutions/merger-acquisitions-buyer",
  maSeller: "/solutions/merger-acquisitions-seller",
  growth: "/solutions/growth-advisory",
  gcc: "/solutions/gcc-setup",
  fundraising: "/solutions/fundraising-ipo",
  technology: "/solutions/technology",
  ecosystem: "/solutions/ecosystem",
  staffAug: "/solutions/staff-augmentation",
} as const;

export const ALL_PAGE_PATHS = [
  ...Object.values(MAIN_ROUTES),
  ...Object.values(SOLUTION_ROUTES),
] as const;
