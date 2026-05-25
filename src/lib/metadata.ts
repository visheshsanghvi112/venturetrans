import type { Metadata } from 'next';

const siteUrl = 'https://transventure.in';
const siteName = 'Trans-Venture';
const siteDescription = 'Trans-Venture partners with IT/Tech service founders to build GCCs, run sell-side and buy-side M&A, and open capital with hyperscaler alliances.';

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | M&A, Growth Advisory & GCC Setup for IT/Tech Services`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    'M&A advisory India',
    'merger and acquisition services',
    'growth advisory',
    'GCC setup India',
    'global capability center',
    'fundraising advisory',
    'IPO advisory',
    'IT services M&A',
    'tech services consulting',
    'B2B technology advisory',
    'SAP implementation',
    'ServiceNow consulting',
    'Snowflake solutions',
    'Databricks consulting',
    'staff augmentation India',
    'BFSI technology',
    'manufacturing data solutions',
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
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
    title: `${siteName} | M&A, Growth Advisory & GCC Setup for IT/Tech Services`,
    description: siteDescription,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${siteName} - 10x Growth Marketplace for B2B Enterprises`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} | M&A, Growth Advisory & GCC Setup`,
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
      { url: '/favicon.svg', type: 'image/svg+xml' },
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
  verification: {
    google: 'your-google-verification-code', // Add your Google Search Console verification code
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
};

// Page-specific metadata generators
export function generatePageMetadata({
  title,
  description,
  path = '',
  keywords = [],
  ogImage,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
}): Metadata {
  const url = `${siteUrl}${path}`;
  const image = ogImage || '/og-image.png';

  return {
    title,
    description,
    keywords: [...(defaultMetadata.keywords as string[]), ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@transventure',
    },
  };
}

// Structured data generators
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteName,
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
    contactType: 'Business Inquiries',
    email: 'alliance@trans-venture.in',
    availableLanguage: ['English'],
  },
  sameAs: [
    // Add your social media URLs here
    // 'https://www.linkedin.com/company/transventure',
    // 'https://twitter.com/transventure',
  ],
  foundingDate: '2020',
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
};

export const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Business Advisory',
  provider: {
    '@type': 'Organization',
    name: siteName,
    url: siteUrl,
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
          name: 'M&A Advisory',
          description: 'Merger and acquisition advisory services for IT/Tech companies',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Growth Advisory',
          description: 'Strategic growth consulting for B2B technology firms',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'GCC Setup',
          description: 'Global Capability Center establishment and management',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Fundraising Advisory',
          description: 'Capital raising and IPO advisory services',
        },
      },
    ],
  },
};

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${siteUrl}${item.url}`,
  })),
});
