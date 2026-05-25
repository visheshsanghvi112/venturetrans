import React from "react";
import Link from "next/link";
import { MAIN_ROUTES } from "@/src/lib/nav-config";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-36 pb-24 text-center">
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-accent">
        404
      </p>
      <h1 className="type-section mt-4">Page not found</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        This route does not exist. Use the menu to explore mandates, ecosystem
        pages, or contact the deal desk.
      </p>
      <Link
        href={MAIN_ROUTES.home}
        className="btn-brand mt-8"
      >
        Back to home
      </Link>
    </div>
  );
}
