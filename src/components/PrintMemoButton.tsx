"use client";

import { Printer } from "lucide-react";

export function PrintMemoButton({ title }: { title: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.print();
        }
      }}
      title={`Print or save 1-page decision memo for ${title}`}
      className="no-print inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-navy transition hover:border-navy hover:bg-alabaster"
    >
      <Printer className="h-3.5 w-3.5 text-brass" />
      Print / Save 1-Page Memo
    </button>
  );
}
