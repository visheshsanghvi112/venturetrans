"use client";

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import TechNavbar from '@/src/components/ui/tech-navbar';
import Footer from '@/src/components/Footer';
import ChatWidget from '@/src/components/ChatWidget';
import Analytics from '@/src/components/Analytics';
import PageLoader from '@/src/components/PageLoader';
import './globals.css';

function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <title>Trans-Venture | M&A, Growth Advisory & GCC Setup for IT/Tech Services</title>
        <meta name="description" content="Trans-Venture partners with IT/Tech service founders to build GCCs, run sell-side and buy-side M&A, and open capital with hyperscaler alliances." />
        <meta name="keywords" content="M&A advisory India, merger and acquisition services, growth advisory, GCC setup India, global capability center, fundraising advisory, IPO advisory, IT services M&A, tech services consulting, B2B technology advisory" />
        
        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#2454c6" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://transventure.in" />
        <meta property="og:title" content="Trans-Venture | M&A, Growth Advisory & GCC Setup for IT/Tech Services" />
        <meta property="og:description" content="Trans-Venture partners with IT/Tech service founders to build GCCs, run sell-side and buy-side M&A, and open capital with hyperscaler alliances." />
        <meta property="og:image" content="https://transventure.in/og-image.png" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Trans-Venture | M&A, Growth Advisory & GCC Setup" />
        <meta name="twitter:description" content="Trans-Venture partners with IT/Tech service founders to build GCCs, run sell-side and buy-side M&A, and open capital with hyperscaler alliances." />
        <meta name="twitter:image" content="https://transventure.in/og-image.png" />
        
        {/* Theme */}
        <meta name="theme-color" content="#2454c6" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#60a5fa" media="(prefers-color-scheme: dark)" />
        
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var s=localStorage.getItem("theme");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var dark=s==="dark"||(s!=="light"&&d);document.documentElement.classList.toggle("dark",dark);document.documentElement.style.colorScheme=dark?"dark":"light";})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Trans-Venture",
              "url": "https://transventure.in",
              "logo": "https://transventure.in/logo.png",
              "description": "M&A, Growth Advisory & GCC Setup for IT/Tech Services",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Mumbai",
                "addressRegion": "Maharashtra",
                "addressCountry": "IN"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-77380-81878",
                "contactType": "Business Inquiries",
                "email": "alliance@trans-venture.in"
              }
            }),
          }}
        />
      </head>
      <body>
        <Analytics />
        <PageLoader />
        <ScrollToTop />
        <TechNavbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
