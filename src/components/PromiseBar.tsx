"use client";

import { Star, Shield, Target, Users } from 'lucide-react';

const promiseItems = [
  {
    icon: Shield,
    title: 'Trust',
    subtitle: '& Integrity',
  },
  {
    icon: Target,
    title: 'Focus on',
    subtitle: 'Outcomes',
  },
  {
    icon: Users,
    title: 'Built for',
    subtitle: 'the Long Term',
  },
];

export const PromiseBar = () => {
  return (
    <div className="mt-16 flex items-center gap-8">
      {/* Promise text */}
      <div className="flex items-center gap-4 flex-1">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-200 dark:shadow-purple-900/20 flex-shrink-0">
          <Star className="w-6 h-6 text-white" fill="white" strokeWidth={1.5} />
        </div>
        <div>
          <span className="text-accent font-semibold">Our Promise:</span>
          <span className="text-muted-foreground text-sm ml-1">
            We are more than a partner – we are an extension of your team, invested in your success, every step of the way.
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="w-px h-12 bg-border"></div>

      {/* Promise items */}
      <div className="flex items-center gap-6">
        {promiseItems.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center bg-background">
              <item.icon className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div className="text-xs text-muted-foreground leading-tight">
              <div>{item.title}</div>
              <div>{item.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
