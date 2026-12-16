import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-alabaster">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-base font-medium text-ink">
            Finance Hero
          </p>
          <p className="mt-1 text-xs text-mutedInk">
            Independent financial education &amp; simulated market practice. No courses sold.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-slateInk">
          <Link href="/simulator" className="hover:text-ink">
            Trading Lab
          </Link>
          <Link href="/tools" className="hover:text-ink">
            Calculators
          </Link>
          <Link href="/learn" className="hover:text-ink">
            Compendium
          </Link>
          <Link href="/about" className="hover:text-ink">
            Methodology &amp; Disclaimer
          </Link>
          <Link href="/privacy" className="hover:text-ink">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-ink">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
