export const metadata = {
  title: "Privacy Policy — Finance Hero",
  description:
    "How Finance Hero handles local browser storage, analytics, and third-party advertising cookies.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-6 py-12">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Legal &amp; Trust
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-mutedInk">Last updated: December 2026</p>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-slateInk">
        <p>
          <strong className="text-ink">1. No Account Required:</strong> Finance Hero
          does not require registration or collect personal financial credentials.
          Your Trading Lab virtual portfolio and order history are stored locally in
          your browser via <code className="font-mono text-xs">localStorage</code>.
        </p>
        <p>
          <strong className="text-ink">2. Cookies &amp; Advertising:</strong> When
          advertising partners (such as Google AdSense) are enabled, third-party
          vendors may use cookies to serve ads based on prior visits. You may opt
          out of personalized advertising via Google’s{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy underline"
          >
            Ads Settings
          </a>
          .
        </p>
        <p>
          <strong className="text-ink">3. Aggregate Analytics:</strong> We may
          collect anonymized pageview and performance telemetry to improve site
          speed and educational clarity.
        </p>
      </div>
    </div>
  );
}
