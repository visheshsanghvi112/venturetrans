import React from 'react';
import { TechNavbar } from './ui/tech-navbar';
import Footer from './Footer';
import SmoothScroll from './SmoothScroll';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-brand-primary text-foreground transition-colors duration-300">
      <SmoothScroll />
      <TechNavbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
