# Finance Hero — Phase 3 & Phase 4 Launch, Traffic & Monetization Playbook

This playbook covers everything needed to take **Finance Hero** from a live Vercel deployment to **\$5,000 – \$10,000/month** in US Tier-1 ad revenue.

---

## Phase 3: Domain, Indexing & AdSense Approval

### 1. Custom `.com` Domain & Environment Variables (Vercel)
1. Register a clean `.com` domain (e.g., `financehero.com` or `thefinancehero.com`).
2. In **Vercel → Project Settings → Domains**, attach your `.com` domain.
3. In **Vercel → Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` = `https://yourdomain.com`
4. Trigger a Redeploy so `/sitemap.xml` (30+ URLs) and `/robots.txt` point to your custom domain.

### 2. Google Search Console Setup
1. Open [Google Search Console](https://search.google.com/search-console) and add your domain property (verify via DNS TXT record).
2. Submit `https://yourdomain.com/sitemap.xml`.
3. Use **URL Inspection → Request Indexing** on your highest-value pages first:
   - `/simulator`
   - `/tools/compound-interest-calculator`
   - `/tools/retirement-calculator`
   - `/tools/rmd-calculator`
   - `/learn/how-to-buy-stocks`
   - `/learn/how-to-invest-in-stocks`
   - `/learn/day-trading-for-beginners`

### 3. Google AdSense Activation
1. Confirm `/about`, `/privacy`, `/terms`, and all 18 `/learn/...` + 5 `/tools/...` pages are live and indexed.
2. Apply at [Google AdSense](https://adsense.google.com) with your custom `.com` domain.
3. Once approved, add your Publisher ID to Vercel Environment Variables:
   - `NEXT_PUBLIC_ADSENSE_CLIENT` = `ca-pub-XXXXXXXXXXXXXXXX`
4. `src/app/layout.tsx` and `src/components/AdSlot.tsx` will automatically load AdSense cleanly without touching the Trading Lab chart/order buttons.

---

## Phase 4: US Traffic Engine & Scaling to \$5,000–\$10,000/Month

### 1. Short-Form Social Funnel (Drives Immediate US Traffic to `/simulator`)
Record 45–60 second screen-capture challenges using the Trading Practice Lab (zero face-cam needed, clean light-mode chart):
1. *"Can you survive the 2008 Credit Crisis with \$100,000? Try it free—no sign-up."*
2. *"Why 90% of day traders fail: watch what happens when you risk 15% vs. 1% per trade."*
3. *"The 1.5% fee trap: how one hidden fund fee steals \$344,000 from your retirement."*
4. *"Why a 50% loss needs a +100% gain just to break even (visualized)."*
5. *"Practice 100 trades before risking \$1 of real money."*

Post on **YouTube Shorts**, **X (Twitter)**, **Reddit** (value-first comments in investing education threads, never spam), and **LinkedIn**, linking directly to `/simulator` or `/tools/compound-interest-calculator`.

### 2. Upgrade Path: AdSense → Mediavine / Raptive
| Milestone | Monthly US Traffic | Target Network | Est. Finance RPM | Est. Monthly Revenue |
| :--- | :--- | :--- | :--- | :--- |
| **Launch** | 5,000 – 25,000 views | Google AdSense | \$15 – \$30 | \$150 – \$750 |
| **Scale** | 50,000+ sessions | **Mediavine** | \$35 – \$55 | \$2,000 – \$4,000 |
| **Target** | 100,000+ pageviews | **Raptive / Mediavine Pro** | \$45 – \$70+ | **\$5,000 – \$10,000+** |

### 3. Next Content & Tool Expansions (When Ready)
- Add `social-security-calculator` (`10k–100k`, Low) and `roth-vs-traditional-ira-calculator` to `/tools/[slug]`.
- Add 10 more long-tail `/learn` guides around `covered calls`, `index fund vs etf`, `dollar cost averaging`, `sharpe ratio`, and `bond duration`.
