"use client";

import React, { useEffect, useState, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import SqueezeLoader from '@/src/components/ui/loading-indicator';

function PageLoaderInner() {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-background/98 backdrop-blur-md transition-opacity duration-200">
      <SqueezeLoader
        size={70}
        color1="#6366f1"
        color2="#8b5cf6"
        spinDuration={6}
        squeezeDuration={2}
        containerClassName="bg-transparent"
      />
    </div>
  );
}

export default function PageLoader() {
  return (
    <Suspense fallback={null}>
      <PageLoaderInner />
    </Suspense>
  );
}
