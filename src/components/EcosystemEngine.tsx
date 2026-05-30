"use client";

import { User, Building2, Users, Globe, ChevronRight, Handshake, TrendingUp, Rocket } from 'lucide-react';

const ecosystemSteps = [
  {
    icon: User,
    title: 'YOU',
    description: 'IT Product & Services companies with ambition and growth potential.',
    color: 'from-blue-500 to-blue-600',
    ringColor: 'border-blue-500',
    dotColor: 'bg-blue-500',
  },
  {
    icon: Building2,
    title: 'MID & LARGE\nSYSTEM INTEGRATORS',
    description: 'Deep relationships with leading integrators to unlock opportunities and accelerate growth.',
    color: 'from-blue-500 to-cyan-400',
    ringColor: 'border-blue-400',
    dotColor: 'bg-blue-400',
    hasRing: true,
  },
  {
    icon: Users,
    title: 'ALLIANCE PARTNER\nNETWORK',
    description: 'Curated ecosystem of alliance partners driving high-quality leads and pipeline growth.',
    color: 'from-purple-500 to-purple-600',
    ringColor: 'border-purple-500',
    dotColor: 'bg-purple-500',
    hasRing: true,
  },
  {
    icon: Globe,
    title: 'ENTERPRISE CUSTOMER\nACCESS (INDIA & USA)',
    description: 'Access to top 500 enterprise customers across India & USA to build strategic, long-term partnerships.',
    color: 'from-purple-600 to-pink-500',
    ringColor: 'border-purple-600',
    dotColor: 'bg-purple-600',
    hasRing: true,
  },
];

const rightFeatures = [
  {
    icon: Handshake,
    title: 'STRATEGIC\nPARTNERSHIPS',
  },
  {
    icon: TrendingUp,
    title: 'STRONG\nPIPELINE',
  },
  {
    icon: Rocket,
    title: 'SCALABLE\nGROWTH',
  },
];

export const EcosystemEngine = () => {
  return (
    <div className="flex items-start gap-8">
      {/* Left: Ecosystem Flow */}
      <div className="flex-1">
        {/* Top label with connecting lines */}
        <div className="relative mb-8">
          <div className="flex items-center justify-center">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/30 to-accent/30"></div>
            <div className="px-4">
              <span className="text-accent text-sm font-bold tracking-[0.2em] uppercase">OUR ECOSYSTEM ENGINE</span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-accent-secondary/30 to-accent-secondary/30"></div>
          </div>
          {/* Connecting dots */}
          <div className="absolute top-0 left-[20%] -translate-y-1/2 w-2 h-2 rounded-full bg-blue-400"></div>
          <div className="absolute top-0 right-[20%] -translate-y-1/2 w-2 h-2 rounded-full bg-purple-400"></div>
        </div>

        {/* Steps */}
        <div className="flex items-start gap-2">
          {ecosystemSteps.map((step, index) => (
            <div key={index} className="flex items-start">
              <div className="flex flex-col items-center text-center" style={{ width: '220px' }}>
                {/* Icon circle */}
                <div className="relative mb-4">
                  {step.hasRing && (
                    <div className={`absolute -inset-3 rounded-full border-2 ${step.ringColor} border-t-transparent rotate-45`}></div>
                  )}
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg shadow-blue-200 dark:shadow-blue-900/20`}>
                    <step.icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                  </div>
                  {index > 0 && (
                    <div className={`absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${step.dotColor} border-2 border-white dark:border-slate-900`}></div>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold text-foreground mb-2 whitespace-pre-line leading-tight">
                  {step.title}
                </h3>

                {/* Underline */}
                <div className={`w-8 h-0.5 bg-gradient-to-r ${step.color} mb-3`}></div>

                {/* Description */}
                <p className="text-xs text-muted-foreground leading-relaxed px-2">
                  {step.description}
                </p>
              </div>

              {/* Arrow between steps */}
              {index < ecosystemSteps.length - 1 && (
                <div className="flex items-center pt-6 px-1">
                  <ChevronRight className="w-5 h-5 text-blue-400" />
                </div>
              )}
            </div>
          ))}

          {/* Final arrow */}
          <div className="flex items-center pt-6 px-1">
            <ChevronRight className="w-5 h-5 text-purple-400" />
          </div>
        </div>
      </div>

      {/* Right: Features */}
      <div className="w-[280px] flex flex-col gap-4 pt-16">
        {/* Top feature with larger icon */}
        <div className="flex items-center gap-4 mb-2">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-200 dark:shadow-purple-900/20">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
        </div>

        {rightFeatures.map((feature, index) => (
          <div key={index} className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/60 transition-colors">
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center bg-background">
              <feature.icon className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <span className="text-sm font-bold text-foreground whitespace-pre-line leading-tight">
              {feature.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
