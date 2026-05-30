"use client";

import { EcosystemEngine } from './EcosystemEngine';
import { PromiseBar } from './PromiseBar';

export default function MethodologySection() {
  return (
    <section className="relative w-full min-h-screen bg-background overflow-hidden border-t border-border">
      {/* Decorative background curves */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute bottom-0 left-0 w-[500px] h-[400px] opacity-[0.06] dark:opacity-[0.03]" viewBox="0 0 500 400" fill="none">
          <ellipse cx="-50" cy="500" rx="400" ry="400" stroke="#6366F1" strokeWidth="2" fill="none" />
          <ellipse cx="-50" cy="500" rx="350" ry="350" stroke="#6366F1" strokeWidth="2" fill="none" />
          <ellipse cx="-50" cy="500" rx="300" ry="300" stroke="#6366F1" strokeWidth="2" fill="none" />
          <ellipse cx="-50" cy="500" rx="250" ry="250" stroke="#6366F1" strokeWidth="2" fill="none" />
          <ellipse cx="-50" cy="500" rx="200" ry="200" stroke="#6366F1" strokeWidth="2" fill="none" />
        </svg>
        <svg className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.04] dark:opacity-[0.02]" viewBox="0 0 600 600" fill="none">
          <ellipse cx="600" cy="0" rx="500" ry="500" stroke="#6366F1" strokeWidth="2" fill="none" />
          <ellipse cx="600" cy="0" rx="450" ry="450" stroke="#6366F1" strokeWidth="2" fill="none" />
          <ellipse cx="600" cy="0" rx="400" ry="400" stroke="#6366F1" strokeWidth="2" fill="none" />
          <ellipse cx="600" cy="0" rx="350" ry="350" stroke="#6366F1" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 py-16">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-0.5 bg-accent"></div>
            <span className="text-accent text-sm font-semibold tracking-wider uppercase">How We Work</span>
          </div>
          <h1 className="text-5xl font-bold text-foreground leading-tight mb-4">
            Our Methodology:<br />
            Driving Success Through<br />
            <span className="text-gradient">
              Strategic Collaboration
            </span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-md">
            We connect your goals with the right ecosystem to unlock opportunities and drive lasting value.
          </p>
        </div>

        <EcosystemEngine />
        <PromiseBar />
      </div>
    </section>
  );
}
