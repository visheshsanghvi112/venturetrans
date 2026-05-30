"use client";

import dynamic from 'next/dynamic';

// Dynamically import InteractiveTree with no SSR
const InteractiveTree = dynamic(() => import('./InteractiveTree'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] relative overflow-hidden flex items-center justify-center bg-secondary/40 border border-border rounded-3xl backdrop-blur-3xl shadow-inner">
      <div className="text-muted-foreground text-sm font-mono">Loading visualization...</div>
    </div>
  ),
});

export default InteractiveTree;
