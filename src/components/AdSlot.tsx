"use client";

import { useEffect } from "react";

interface AdSlotProps {
  slotId: string;
  format?: "auto" | "horizontal" | "rectangle";
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Renders a non-intrusive, zero-layout-shift Google AdSense slot
 * only when NEXT_PUBLIC_ADSENSE_CLIENT is configured in environment variables.
 */
export function AdSlot({ slotId, format = "auto" }: AdSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  useEffect(() => {
    if (!client) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense push errors in dev/ad-blocked environments
    }
  }, [client]);

  if (!client) return null;

  return (
    <aside
      aria-label="Advertisement"
      className="my-6 flex min-h-[100px] items-center justify-center rounded-xl border border-hairline bg-alabaster/60 px-4 py-3"
    >
      <ins
        className="adsbygoogle block w-full"
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
