# Finance Hero — Master Strategy, Keyword Map & Execution Roadmap

> **Repository:** `https://github.com/dhshishirD/finance-hero`  
> **Local Workspace:** `E:\Finance Hero`  
> **Created:** December 16, 2026  
> **North Star:** Build an institutional-grade, 100% light-mode financial knowledge hub & deterministic trading practice lab that earns **\$5,000 – \$10,000/month** from US Tier-1 ad revenue (AdSense → Mediavine / Raptive) without selling courses, signals, or hype.

---

## 1. Core Vision & Brand Standards

### Brand Positioning
- **Promise:** *"Free financial mastery & risk-free trading practice — no courses sold, ever."*
- **Visual Identity:** 100% light-mode (`#FFFFFF` paper, `#FAF8F5` alabaster, `#141413` ink, `#0F2537` Oxford navy, `#1B6B4A` forest green, `#B3261E` crimson, `#9A7B3E` antique brass).
- **Editorial Rule:** Profound whitespace, Google-level clarity, crisp high-impact copy ("tell less, impact highly"), paired with **custom SVG diagrams, interactive calculators, and a real trading engine** so both visitors and Google recognize every page as deep, high-utility content (never thin).
- **Strict Exclusions:** Zero dark backgrounds, zero superficial AI buttons, zero get-rich-quick promises.

### The \$5,000 – \$10,000 / Month Revenue Math
- **AdSense Benchmark (US Finance):** ~\$15 – \$35 RPM
  - \$5,000/mo @ \$25 RPM = **200,000 pageviews/month**
  - \$10,000/mo @ \$25 RPM = **400,000 pageviews/month**
- **Premium Ad Networks (Mediavine @ 50k sessions/mo, Raptive @ 100k pageviews/mo):** ~\$35 – \$70+ RPM
  - \$10,000/mo @ \$50 RPM = **200,000 pageviews/month** (~6,700 pageviews/day)
- **Why the Trading Lab Multiplies RPM:** Long active sessions (10–30+ minutes practicing trades) drive high ad viewability and legitimate impression density—while keeping ads cleanly outside the chart/order buttons.

---

## 2. Verified US Keyword Research & Goal Mapping

*Source: Google Keyword Planner — Location: **United States**, Language: **English**, Period: **Dec 2025 – Nov 2026**.*

### A. Traffic & Retention Magnets (Tools + Simulator)
| Keyword | Avg. Monthly Searches | Competition | Top of Page Bid (Low – High) | Target Route |
| :--- | :--- | :--- | :--- | :--- |
| `compound interest calculator` | **100k – 1m** | **Low** | US\$0.18 – US\$3.50 | `/tools` |
| `interest on interest calculator` | **100k – 1m** | **Low** | US\$1.02 – US\$5.01 | `/tools` |
| `stock market simulator` | **10k – 100k** | **Low** | US\$1.40 – US\$4.61 | `/simulator` |
| `day trading simulator` | **10k – 100k** | **Low** | US\$1.50 – US\$5.16 | `/simulator` |
| `paper trading` | **10k – 100k** | Medium | US\$2.36 – US\$9.33 | `/simulator` |

### B. High-CPC Educational Pillars (US Ad Revenue Engine)
| Keyword | Avg. Monthly Searches | Competition | Top of Page Bid (Low – High) | Planned / Target Route |
| :--- | :--- | :--- | :--- | :--- |
| `day trading` | **100k – 1m** | **Low** | US\$3.55 – US\$14.85 | `/learn/day-trading-for-beginners` |
| `how to buy stocks` | 10k – 100k | Medium | **US\$4.49 – US\$25.41** | `/learn/how-to-buy-stocks` |
| `how to invest in stocks` | 10k – 100k | Medium | **US\$3.17 – US\$17.00** | `/learn/how-to-invest-in-stocks` |
| `how to invest` | 10k – 100k | **Low** | **US\$2.56 – US\$15.10** | `/learn/how-to-invest` |
| `how to start investing` | 10k – 100k | Medium | **US\$2.27 – US\$14.25** | `/learn/how-to-start-investing` |
| `how to buy gold` | 10k – 100k | Medium | **US\$2.45 – US\$13.47** | `/learn/how-to-buy-gold` |
| `quantitative trading` | 10k – 100k | **Low** | US\$2.24 – US\$18.00 | `/learn/quantitative-trading` |
| `financial education` | 10k – 100k | **Low** | US\$2.90 – US\$14.87 | `/learn` |
| `private credit` | 10k – 100k | **Low** | **US\$5.59 – US\$24.90** | `/learn/private-credit-explained` |
| `peer to peer lending` | 10k – 100k | Medium | US\$3.10 – US\$13.14 | `/learn/peer-to-peer-lending` |
| `sustainable finance` | 10k – 100k | **Low** | US\$2.92 – US\$15.57 | `/learn/sustainable-finance` |
| `finance` (seed) | 100k – 1m | **Low** | US\$3.21 – US\$15.33 | `/` (Hub) |

### C. Next Keyword Clusters to Research (Phase 2 Expansion)
- `options trading`, `swing trading`, `how to invest in s&p 500`
- `retirement calculator`, `passive income`, `financial freedom`, `dividend calculator`

---

## 3. Product & Content Workflow ("Read → Calculate → Practice")

Every page published on Finance Hero follows this 6-step production standard:

1. **Keyword & Intent Selection:** Pick one verified US keyword from Section 2 with clear informational or tool intent.
2. **Classic Literature Synthesis:** Distill the core mathematical/behavioral law from timeless works (*The Intelligent Investor*, *Reminiscences of a Stock Operator*, *The Psychology of Money*, *The Richest Man in Babylon*, *Market Wizards*).
3. **Visual-First Graphic:** Build a dedicated, light-mode **custom SVG diagram** or interactive chart so visitors understand the core law in 5 seconds.
4. **Concise High-Impact Copy:** Pair the visual with 1 core axiom, 3 crisp operational rules, and 1 structured reference table—no filler.
5. **Simulator / Calculator Bridge:** Link directly to `/simulator?regime=...` or `/tools` so the reader immediately applies the concept with \$100,000 virtual capital.
6. **YMYL & QA Check:** Confirm clean light-mode typography, educational disclaimer, metadata/OG tags, and zero console/build errors before pushing to `main`.

---

## 4. Work Phases & Milestones

### Phase 0: Foundation & MVP — **COMPLETED**
- [x] Next.js 14 + TypeScript + Tailwind CSS light-mode design system (`Lora`, `Inter`, `JetBrains Mono`)
- [x] Deterministic Trading Engine (`Market`, `Limit`, `Stop`, `OCO` Stop-Loss/Take-Profit brackets, 2 bps slippage, buying-power validation, weighted-average accounting)
- [x] 4 Historical Market Regimes (`2020 Shock & V-Recovery`, `2008 Credit Crisis`, `2023–2024 Secular Breakout`, `Range-Bound Consolidation`)
- [x] Light-mode TradingView Lightweight Charts terminal with `SMA 20`, `EMA 50`, volume, and entry/exit markers
- [x] Compounding Engine (Nominal vs. Real Inflation-Adjusted Wealth) + Position Size / R-Multiple Calculator
- [x] 4 Classical Compendium monographs with custom SVG diagrams
- [x] Verified locally on `http://localhost:3000` and pushed to `dhshishirD/finance-hero`

### Phase 1: SEO Infrastructure & High-CPC Pillar Launch — **COMPLETED**
- [x] Deploy `dhshishirD/finance-hero` to Vercel (`vercel.com/new/speak-up4/success`)
- [x] Add `sitemap.xml`, `robots.txt`, and per-page SEO metadata (`generateMetadata`)
- [x] Add dedicated **Privacy Policy** (`/privacy`) and **Terms** (`/terms`) pages (required for AdSense approval)
- [x] Publish **14 High-CPC & Long-Tail US Pillar Pages** (+ 4 foundational laws = **18 Compendium pages total**) with custom SVG visuals, worked math, `Article` + `FAQPage` JSON-LD schema, and Retirement/401(k)/Roth IRA Planner:
  1. `/learn/how-to-invest-in-stocks` (US\$3.17–\$17.00)
  2. `/learn/how-to-buy-stocks` (US\$4.49–\$25.41)
  3. `/learn/day-trading-for-beginners` (100k–1m, US\$3.55–\$14.85)
  4. `/learn/how-to-start-investing` (US\$2.27–\$14.25)
  5. `/learn/how-to-buy-gold` (US\$2.45–\$13.47)
  6. `/learn/how-to-invest-in-sp500`
  7. `/learn/quantitative-trading` (US\$2.24–\$18.00)
  8. `/learn/private-credit-explained` (US\$5.59–\$24.90)
  9. `/learn/peer-to-peer-lending` (US\$3.10–\$13.14)
  10. `/learn/swing-trading-strategy`
  11. `/learn/options-trading-for-beginners` (US\$1.95–\$13.49)
  12. `/learn/how-to-read-candlestick-charts`
  13. `/learn/risk-management-in-trading` (US\$1.78–\$7.56)
  14. `/learn/how-to-build-passive-income` (US\$0.52–\$7.78)
- [x] Add **Retirement, 401(k) & Roth IRA Planner** to `/tools` (targeting `retirement planner` 100k–1m, `roth ira calculator` 100k–1m, `401k calculator` 100k–1m)

### Phase 2: Trading Lab Depth & Retention Engine — **COMPLETED**
- [x] Add 4 more historical regimes (`1999–2000 Blow-Off & Bust`, `2022 Rate-Hike Bear Market`, `2021 High-Beta Boom & Unwind`, `Digital Asset Volatility Cycle` — **8 total**)
- [x] Add **Post-Session Trade Audit** (deterministic Discipline Grade, Stop-Loss usage %, Profit Factor & Drawdown diagnostics, Session Equity Curve, and **Alpha vs. Buy-and-Hold** benchmark)
- [x] Add **Bollinger Bands (20, 2)** overlay, live **RSI(14)** badge, and **Export CSV** trade ledger
- [x] Add **IRS RMD Calculator** (`rmd calculator`, `required minimum distribution calculator`) & **Dividend Yield-on-Cost Calculator** to `/tools` (**5 calculators total**)

### Phase 3: US Traffic Acquisition & AdSense Monetization
- [ ] Submit sitemap to Google Search Console and track US impressions/CTR
- [ ] Launch short-form visual content funnel (YouTube Shorts / X / LinkedIn) showcasing 60-second Trading Lab challenges (*"Can you survive the 2008 crash with \$100k?"*)
- [ ] Apply for **Google AdSense** once 15–20 deep pages + all trust pages are indexed
- [ ] Place clean, non-intrusive ad slots in article sidebars/breaks and outside the Trading Lab canvas

### Phase 4: Scale to \$5,000 – \$10,000 / Month
- [ ] Run Phase 2 Keyword Planner research (`options trading`, `passive income`, `retirement calculator`, `dividend calculator`)
- [ ] Expand to 40–60+ visual-first explainers and 5+ interactive calculators
- [ ] Hit **50,000+ monthly US sessions** → Apply to **Mediavine** (and **Raptive** at 100,000+ pageviews) to maximize US RPM

---

## 5. Quick Resume Commands (For Tonight)

```powershell
cd "E:\Finance Hero"
npm.cmd run dev
```

When ready to push updates to GitHub:
```powershell
git add .
git commit -m "Describe changes"
git push
```
