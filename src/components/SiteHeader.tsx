"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/simulator", label: "Trading Lab" },
  { href: "/tools", label: "Calculators" },
  { href: "/states", label: "50 States" },
  { href: "/learn", label: "Academy" },
  { href: "/stories", label: "Chronicles" },
  { href: "/about", label: "Philosophy" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:h-16 sm:flex-nowrap sm:px-6 sm:py-0">
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-navy bg-navy text-xs font-serif font-semibold tracking-wider text-white">
            FH
          </span>
          <span className="font-serif text-lg sm:text-xl font-medium tracking-tight text-ink">
            Finance Hero
          </span>
        </Link>

        <nav className="flex w-full sm:w-auto items-center gap-4 sm:gap-7 overflow-x-auto pb-1 sm:pb-0">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap py-2 sm:py-1 text-xs sm:text-sm transition-colors ${
                  active
                    ? "font-medium text-navy underline decoration-brass decoration-2 underline-offset-8"
                    : "text-slateInk hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
