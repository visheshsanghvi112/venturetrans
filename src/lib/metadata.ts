import type { Metadata } from 'next';

const siteUrl = 'https://trans-venture.in';
const siteName = 'Trans-Venture';
const siteTitle = 'Trans-Venture – 10x Growth Marketplace for B2B Enterprises';
const siteDescription = 'Trans-Venture is a specialized M&A and growth advisory firm for IT services and tech companies. We help founders unlock 10x growth through strategic partnerships, acquisitions, GCC setup, global expansion, investor access, and fundraising support.';

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    'M&A advisory',
    'merger and acquisition',
    'growth advisory',
    'GCC setup',
    'global capability center',
    'fundraising',
    'IPO advisory',
    'IT services',
    'tech companies',
    'B2B enterprise',
    '10x growth',
    'strategic partnerships',
    'technology enablement',
    'SAP',
    'ServiceNow',
    'Snowflake',
    'Databricks',
    'staff augmentation',
    'BFSI technology',
    'manufacturing solutions',
  ],
  authors: [{ name: 'Trans-Venture' }],
  creator: 'Trans-Venture',
  publisher: 'Trans-Venture',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Trans-Venture – 10x Growth Marketplace',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.png'],
    creator: '@transventure',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#2454c6',
      },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: siteUrl,
  },
};

// Page-specific metadata generators
export function generatePageMetadata({
  title,
  description,
  path = '',
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${siteUrl}${path}`;
  
  return {
    title,
    description,
    keywords: [...defaultMetadata.keywords as string[], ...keywords],
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: 'website',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
    alternates: {
      canonical: url,
    },
  };
}

// Structured data for organization
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Trans-Venture',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description: siteDescription,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-77380-81878',
    contactType: 'Business',
    email: 'alliance@trans-venture.in',
    availableLanguage: ['English'],
  },
  sameAs: [
    'https://linkedin.com/company/trans-venture',
    'https://twitter.com/transventure',
  ],
};

// Structured data for services
export const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Business Advisory',
  provider: {
    '@type': 'Organization',
    name: 'Trans-Venture',
  },
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Advisory Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Merger & Acquisitions Advisory',
          description: 'Strategic M&A advisory for IT services and tech companies',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Growth Advisory',
          description: '10x growth strategies for B2B enterprises',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'GCC Setup',
          description: 'Global Capability Center establishment and scaling',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Fundraising & IPO Advisory',
          description: 'Capital raising and public offering guidance',
        },
      },
    ],
  },
};
