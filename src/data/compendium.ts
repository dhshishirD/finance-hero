export type DiagramType =
  | "drawdown"
  | "margin"
  | "asymmetry"
  | "compounding"
  | "order-execution"
  | "capital-ladder"
  | "gold-hedge"
  | "index-fee-drag"
  | "systematic-edge"
  | "credit-yield-risk"
  | "options-payoff"
  | "candlestick-anatomy";

export interface CompendiumEntry {
  slug: string;
  title: string;
  subtitle: string;
  sourceTradition: string;
  readTime: string;
  axiom: string;
  diagramType: DiagramType;
  regimeId: string;
  regimeLabel: string;
  deepAnalysis: string[];
  workedExample: {
    title: string;
    scenario: string;
    steps: string[];
    takeaway: string;
  };
  rules: { heading: string; summary: string }[];
  pitfalls: { mistake: string; fix: string }[];
  tableTitle: string;
  tableHeaders: string[];
  tableRows: string[][];
  faqs: { q: string; a: string }[];
}

export const COMPENDIUM_ENTRIES: CompendiumEntry[] = [
  {
    slug: "asymmetry-of-drawdown",
    title: "The Asymmetry of Drawdown",
    subtitle: "Why surviving a crash matters more than catching the top.",
    sourceTradition: "Benjamin Graham & Paul Tudor Jones · Risk Arithmetic",
    readTime: "6 min · visual + worked math",
    axiom:
      "Losses compound against you geometrically. A 50% drawdown demands a 100% return simply to return to zero.",
    diagramType: "drawdown",
    regimeId: "bear-capitulation-2008",
    regimeLabel: "Practice Surviving 2008 Credit Crisis",
    deepAnalysis: [
      "Most new market participants focus exclusively on upside percentage targets while treating losses as linear setbacks. In reality, capital behaves asymmetrically: every dollar lost shrinks the base available to generate future returns. Losing 50% of a $100,000 account leaves $50,000, which must double (+100%) just to recover the original principal.",
      "Institutional desks solve this by sizing every position backward from its invalidation point. Instead of asking 'How much can I make if this works?', they ask 'If my stop-loss triggers, what exact percentage of total equity disappears?' Keeping individual trade risk at 1% or less makes ruin mathematically remote, even during a severe losing streak.",
    ],
    workedExample: {
      title: "Worked Example: 1% Risk Discipline vs. 15% Oversizing",
      scenario:
        "Two traders start with $100,000 and hit an identical 6-trade losing streak during a volatile market regime.",
      steps: [
        "Trader A risks 1% ($1,000) per trade. After 6 consecutive losses, equity stands at $94,148 (-5.85%). Only a +6.2% gain is needed to hit new highs.",
        "Trader B risks 15% per trade. After 6 consecutive losses, equity collapses to $37,715 (-62.29%).",
        "Trader B now requires a +165.1% return just to get back to $100,000—turning a routine cold streak into near-permanent impairment.",
      ],
      takeaway:
        "Surviving drawdowns is not defensive timidity; it is the mathematical prerequisite for compounding.",
    },
    rules: [
      {
        heading: "1. Cap Every Trade at 1%–2% Equity Risk",
        summary:
          "If a single mistake can only cost 1% of capital, it takes 20 consecutive losses to suffer an 18% drawdown — leaving you mentally and financially intact.",
      },
      {
        heading: "2. Define the Exit Before the Entry",
        summary:
          "A stop-loss is not pessimism; it is the price of knowing your exact maximum loss before emotion enters the room.",
      },
      {
        heading: "3. Never Average Down on a Broken Thesis",
        summary:
          "Adding to a losing position without a hard invalidation level turns a routine paper cut into a career-ending liquidation.",
      },
    ],
    pitfalls: [
      {
        mistake: "Widening a stop-loss after price moves against you",
        fix: "Lock an OCO stop-loss at order entry and treat it as non-negotiable.",
      },
      {
        mistake: "Sizing positions by round share counts (e.g., 'always 100 shares')",
        fix: "Compute exact shares from (Account × Risk %) ÷ (Entry − Stop).",
      },
      {
        mistake: "Trying to 'win it all back' on the next trade with double size",
        fix: "Cut position size in half after any 5% account drawdown until rhythm returns.",
      },
    ],
    tableTitle: "The Recovery Trap: Loss vs. Required Gain",
    tableHeaders: ["Portfolio Drawdown", "Remaining Capital", "Gain Required to Break Even"],
    tableRows: [
      ["-10%", "$90,000", "+11.1%"],
      ["-25%", "$75,000", "+33.3%"],
      ["-50%", "$50,000", "+100.0%"],
      ["-75%", "$25,000", "+300.0%"],
      ["-90%", "$10,000", "+900.0%"],
    ],
    faqs: [
      {
        q: "What is a safe maximum drawdown for a disciplined trader?",
        a: "Most institutional mandates treat 10%–15% peak-to-trough drawdown as a warning threshold where risk per trade is automatically reduced.",
      },
      {
        q: "Does a tight stop-loss guarantee I won't lose more than 1%?",
        a: "In normal liquid sessions, yes. Overnight gaps can cause slippage past a stop price, which is why avoiding oversized overnight concentrated bets matters.",
      },
    ],
  },
  {
    slug: "margin-of-safety",
    title: "Margin of Safety",
    subtitle: "Paying 60 cents for a dollar of durable earning power.",
    sourceTradition: "Benjamin Graham · The Intelligent Investor",
    readTime: "6 min · visual + worked math",
    axiom:
      "The function of margin of safety is to render an accurate forecast of the future unnecessary.",
    diagramType: "margin",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Practice 2020 Shock & V-Recovery",
    deepAnalysis: [
      "Benjamin Graham introduced the margin of safety in Security Analysis and The Intelligent Investor as the single most important concept in sound investing. Because future earnings, interest rates, and competitive threats cannot be predicted with precision, your purchase price must absorb forecasting errors before permanent capital loss occurs.",
      "In practice, margin of safety works identically to engineering tolerances on a bridge: if a bridge is rated for 30,000 pounds, you do not drive a 29,900-pound truck across it. When a business appears worth $100 per share on conservative cash-flow assumptions, demanding an entry at $65 creates both downside protection and asymmetric upside.",
    ],
    workedExample: {
      title: "Worked Example: Conservative Valuation vs. Fair-Value Re-Rating",
      scenario:
        "A profitable industrial company generates $6.00/share in normalized free cash flow and trades at $100 during optimism, then drops to $65 during a macro selloff.",
      steps: [
        "Conservative intrinsic value estimate (16× normalized free cash flow) = $96/share.",
        "Buying at $65 provides a 32% margin of safety below intrinsic value.",
        "Even if recession permanently reduces normalized cash flow by 20% (new fair value = $76.80), the $65 entry still yields +18.2% upside rather than a loss.",
      ],
      takeaway:
        "A wide entry discount turns macro uncertainty from a threat into an ally.",
    },
    rules: [
      {
        heading: "1. Separate Price From Intrinsic Value",
        summary:
          "Price is what you pay in the auction; value is the discounted cash a business produces over its lifetime.",
      },
      {
        heading: "2. Demand a Buffer for Error",
        summary:
          "Even careful estimates are wrong. Buying only at a 30%–40% discount absorbs recessions, management mistakes, and macro shocks.",
      },
      {
        heading: "3. Treat Mr. Market as a Servant",
        summary:
          "Daily quotes exist to offer you liquidity when panic or euphoria misprices an asset — never to tell you what a business is worth.",
      },
    ],
    pitfalls: [
      {
        mistake: "Confusing a cheap stock price with a value bargain ('value traps')",
        fix: "Verify balance-sheet debt and positive free cash flow before buying a falling stock.",
      },
      {
        mistake: "Paying peak multiples for great companies ('a great business at any price')",
        fix: "Even elite companies deliver poor 5-year returns if bought at 50× earnings with zero margin of safety.",
      },
      {
        mistake: "Selling out of boredom the week after buying at a discount",
        fix: "Allow 12–36 months for market sentiment to re-rate mispriced fundamentals.",
      },
    ],
    tableTitle: "Discount Buffer vs. Downside Protection",
    tableHeaders: ["Entry Discount to Value", "If Value Falls 20%", "Outcome at Fair Value"],
    tableRows: [
      ["0% (Full Price)", "-20% Loss", "0% Return"],
      ["20% Discount", "Break-Even", "+25% Gain"],
      ["35% Discount", "+23% Gain", "+54% Gain"],
      ["50% Discount", "+60% Gain", "+100% Gain"],
    ],
    faqs: [
      {
        q: "How do I apply margin of safety to index investing?",
        a: "Through valuation awareness and time horizon: never deploy money you need within 3–5 years into equities, and keep buying steadily during market-wide 20% drawdowns.",
      },
      {
        q: "Can high-growth companies have a margin of safety?",
        a: "Yes, if their durable competitive moat and cash-flow reinvestment runway justify a conservative intrinsic value well above current market cap.",
      },
    ],
  },
  {
    slug: "asymmetric-payoffs",
    title: "Asymmetric Payoffs & Expectancy",
    subtitle: "How great traders win even when they are wrong half the time.",
    sourceTradition: "Jesse Livermore & Market Wizards · Expectancy Math",
    readTime: "6 min · visual + worked math",
    axiom:
      "It is not whether you are right or wrong that matters, but how much you make when right versus how much you lose when wrong.",
    diagramType: "asymmetry",
    regimeId: "momentum-breakout-2023",
    regimeLabel: "Practice 2023–2024 Secular Breakout",
    deepAnalysis: [
      "Human psychology craves high win rates: in school, 90% is an A and 40% is failing. In financial markets, however, win rate without payoff ratio is meaningless. A trader who wins 80% of the time making $200, then loses $1,500 on the remaining 20%, has a negative mathematical expectancy and will go broke.",
      "Professional traders measure performance in R-multiples, where 1R equals the initial dollar risk defined by your stop-loss. When average winners reach +2.5R to +4R while losers are cut cleanly at -1R, a 40% win rate produces steady, compounding equity growth.",
    ],
    workedExample: {
      title: "Worked Example: 10-Trade Expectancy at a 40% Win Rate",
      scenario:
        "You risk $1,000 per trade (1R = $1,000) across 10 setups, targeting 3:1 reward-to-risk (+3R = $3,000).",
      steps: [
        "6 losing trades hit your hard stop: 6 × (-$1,000) = -$6,000.",
        "4 winning trades hit your 3R target: 4 × (+$3,000) = +$12,000.",
        "Net Profit = +$6,000 (+6R), or +$600 positive expectancy per trade—despite losing 60% of the time.",
      ],
      takeaway:
        "Stop optimizing for being right on every trade; optimize for cutting losers at -1R and letting winners reach +3R.",
    },
    rules: [
      {
        heading: "1. Think in R-Multiples, Not Dollars",
        summary:
          "Normalize every trade by its initial risk (1R). Losing 1R three times and winning 4R once leaves you net +1R despite a 25% win rate.",
      },
      {
        heading: "2. Let Winners Breathe, Cut Losers Mechanically",
        summary:
          "Most beginners invert human nature: they take quick small profits to feel right and hold losers hoping to break even.",
      },
      {
        heading: "3. Trade Only When Skew Exists",
        summary:
          "If a setup does not offer at least 2R to 3R of realistic upside for 1R of risk, pass and keep your powder dry.",
      },
    ],
    pitfalls: [
      {
        mistake: "Capping winners early at +0.5R out of fear of giving back open profit",
        fix: "Scale out half at +2R and trail a stop behind structure for the remainder.",
      },
      {
        mistake: "Removing a stop-loss because 'it usually bounces back'",
        fix: "One uncontained -8R loss erases eight disciplined +1R wins.",
      },
      {
        mistake: "Evaluating a strategy on a single trade outcome",
        fix: "Judge execution over blocks of 20–30 trades using Profit Factor and Expectancy.",
      },
    ],
    tableTitle: "Minimum Win Rate Needed to Break Even",
    tableHeaders: ["Reward : Risk Ratio", "Break-Even Win Rate", "Net Expectancy at 45% Win Rate"],
    tableRows: [
      ["1 : 1", "50.0%", "-0.10 R (Losing)"],
      ["2 : 1", "33.3%", "+0.35 R (Profitable)"],
      ["3 : 1", "25.0%", "+0.80 R (Strong Edge)"],
      ["4 : 1", "20.0%", "+1.25 R (Institutional)"],
    ],
    faqs: [
      {
        q: "What is a strong Profit Factor in real trading?",
        a: "A Profit Factor (Gross Wins ÷ Gross Losses) above 1.5 across 50+ trades indicates a solid edge; above 2.0 is institutional grade.",
      },
      {
        q: "How can I calculate my R-multiple before placing an order?",
        a: "Use the Position Size Calculator in our Calculators tab—it automatically computes 1R, 2R, and 3R target prices.",
      },
    ],
  },
  {
    slug: "eighth-wonder-compounding",
    title: "The Tipping Point of Compounding",
    subtitle: "Why 85% of wealth arrives in the final third of the timeline.",
    sourceTradition: "The Richest Man in Babylon & The Psychology of Money",
    readTime: "6 min · visual + worked math",
    axiom:
      "Good investing is not about earning the highest return in a single year; it is about earning steady returns for an uninterrupted decade.",
    diagramType: "compounding",
    regimeId: "range-mean-reversion",
    regimeLabel: "Practice Discipline in Range Markets",
    deepAnalysis: [
      "Human intuition is linear, while compounding is exponential. In the first five to seven years of disciplined saving and investing, progress feels painfully slow—because your monthly contributions do almost all the heavy lifting while investment gains look modest.",
      "Past year 15, the curve crosses an inflection point where annual investment returns exceed your annual contributions. As Morgan Housel noted in The Psychology of Money, over 90% of Warren Buffett’s net worth was accumulated after his 65th birthday—not because he earned 50% a year, but because he compounded steadily for over seven decades without interruption.",
    ],
    workedExample: {
      title: "Worked Example: $500/Month at 9% Annual Return",
      scenario:
        "An investor contributes $500 every month ($6,000/year) for 30 years into a diversified portfolio earning 9% annually.",
      steps: [
        "Years 1–10: You contribute $60,000; balance reaches $96,757 ($36,757 growth).",
        "Years 11–20: Balance jumps to $333,943—compounded growth now exceeds total contributions.",
        "Years 21–30: Balance surges to $915,372—$581,429 of growth arrives in the final decade alone.",
      ],
      takeaway:
        "Time in the market is the multiplier; interrupting the curve resets the exponential clock.",
    },
    rules: [
      {
        heading: "1. Pay Yourself First (The 10%–20% Floor)",
        summary:
          "Compounding requires fuel. Consistent monthly additions matter more than stock-picking in the first five years.",
      },
      {
        heading: "2. Never Interrupt the Curve",
        summary:
          "Panic-selling during a downturn or blowing up on leverage resets the exponential clock back to year one.",
      },
      {
        heading: "3. Measure Returns After Inflation",
        summary:
          "Nominal dollars flatter; real purchasing power tells the truth. Always benchmark growth against 2.5%–3% annual inflation.",
      },
    ],
    pitfalls: [
      {
        mistake: "Waiting until you have 'enough money' to start investing",
        fix: "Delaying by 10 years cuts ending wealth roughly in half even at identical contribution rates.",
      },
      {
        mistake: "Chasing speculative 50% annual returns with leverage",
        fix: "A single 100% wipeout multiplies your compounding chain by zero.",
      },
      {
        mistake: "Ignoring inflation when planning retirement numbers",
        fix: "Use our Compounding Engine's Real Purchasing Power line to plan in today's dollars.",
      },
    ],
    tableTitle: "$500/Month at 9% Annual Return Over Time",
    tableHeaders: ["Year", "Total Contributed", "Account Balance", "Share From Compounding"],
    tableRows: [
      ["Year 5", "$30,000", "$37,712", "20.4%"],
      ["Year 10", "$60,000", "$96,757", "38.0%"],
      ["Year 20", "$120,000", "$333,943", "64.1%"],
      ["Year 30", "$180,000", "$915,372", "80.3%"],
    ],
    faqs: [
      {
        q: "What is the Rule of 72?",
        a: "Divide 72 by your annual return percentage to estimate how many years it takes to double your money (e.g., 72 ÷ 9% = ~8 years).",
      },
      {
        q: "Does compounding work if I invest quarterly instead of monthly?",
        a: "Yes, though automated monthly investing puts cash to work earlier and smooths out entry prices.",
      },
    ],
  },
  {
    slug: "how-to-invest-in-stocks",
    title: "How to Invest in Stocks",
    subtitle: "Owning productive cash flows instead of chasing ticker noise.",
    sourceTradition: "Equity Ownership & Capital Allocation",
    readTime: "6 min · visual + worked math",
    axiom:
      "In the short run, the market is a voting machine; in the long run, it is a weighing machine of earnings.",
    diagramType: "index-fee-drag",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Practice Holding Through Volatility",
    deepAnalysis: [
      "Buying a stock is not buying a flickering symbol on a screen—it is acquiring fractional ownership in a real business with employees, customers, assets, and cash flows. Over multi-decade horizons, US corporate earnings and reinvested dividends have historically outpaced inflation, bonds, and cash.",
      "Successful equity investors separate their capital into a Core and an optional Satellite. The Core (typically 80%–100% of long-term wealth) sits in ultra-low-cost broad index ETFs, guaranteeing you capture market-wide profit growth without single-company bankruptcy risk.",
    ],
    workedExample: {
      title: "Worked Example: Core-Satellite Equity Portfolio ($50,000)",
      scenario:
        "An investor wants broad US market compounding without betting everything on individual stock picks.",
      steps: [
        "Core (85% = $42,500): Allocated to a broad US index ETF (0.03% expense ratio) holding 500+ companies.",
        "Satellite (15% = $7,500): Reserved for 3–5 high-conviction businesses researched via annual 10-K filings.",
        "Even if one satellite stock drops 50%, the total portfolio impact is capped at -1.5% to -2.5%, preserving long-term compounding.",
      ],
      takeaway:
        "Structure your portfolio so single-stock mistakes cannot derail your financial timeline.",
    },
    rules: [
      {
        heading: "1. Anchor 80%+ in Broad Low-Cost Core",
        summary:
          "Broad market ETFs capture corporate earnings growth at 0.03%–0.05% annual expense, eliminating single-company blowup risk.",
      },
      {
        heading: "2. Automate Contributions Through Drawdowns",
        summary:
          "Buying fixed dollar amounts monthly lowers your average cost basis automatically during recessions.",
      },
      {
        heading: "3. Measure Business Quality Before Price",
        summary:
          "For individual equities, prioritize return on invested capital, durable free cash flow, and manageable debt.",
      },
    ],
    pitfalls: [
      {
        mistake: "Buying stocks solely because they are trending on social media",
        fix: "Require a 1-sentence thesis backed by revenue growth, cash flow, and valuation.",
      },
      {
        mistake: "Panic-selling during a 20% market correction",
        fix: "Treat corrections as scheduled sales on future corporate earnings.",
      },
      {
        mistake: "Over-trading inside a taxable brokerage account",
        fix: "Hold core positions >12 months to qualify for lower long-term capital gains rates.",
      },
    ],
    tableTitle: "Core Equity Approaches Compared",
    tableHeaders: ["Approach", "Typical Annual Cost", "Diversification", "Time Commitment"],
    tableRows: [
      ["Broad Index ETF", "0.03% – 0.08%", "500 – 3,500 companies", "15 min / quarter"],
      ["Quality Dividend Core", "0.06% – 0.15%", "50 – 150 companies", "1 hr / month"],
      ["Individual Equities", "0.00% (research cost)", "10 – 25 companies", "5+ hrs / week"],
    ],
    faqs: [
      {
        q: "How much money do I need to start investing in stocks?",
        a: "Most major US brokerages offer $0 commissions and fractional shares, allowing you to start with as little as $50–$100.",
      },
      {
        q: "Should I pick individual stocks or buy index funds?",
        a: "Start with a broad index ETF as your foundation; add individual stocks only if you enjoy reading financial statements.",
      },
    ],
  },
  {
    slug: "how-to-buy-stocks",
    title: "How to Buy Stocks Without Overpaying",
    subtitle: "Order types, bid-ask spreads, and why market orders cost beginners.",
    sourceTradition: "Market Microstructure & Execution Discipline",
    readTime: "5 min · visual + worked math",
    axiom:
      "A disciplined limit order turns volatility from an enemy into a discount mechanism.",
    diagramType: "order-execution",
    regimeId: "range-mean-reversion",
    regimeLabel: "Practice Limit & Stop Orders",
    deepAnalysis: [
      "Every stock trade takes place in a two-sided auction: the Bid (highest price buyers will pay right now) and the Ask (lowest price sellers will accept right now). When you click 'Buy Market', you cross the spread and pay the Ask immediately—which can be dangerously wide at market open or in thinly traded stocks.",
      "Understanding the three foundational order types—Market, Limit, and Stop—eliminates unnecessary slippage. Limit orders let you name your maximum purchase price; Stop orders trigger protective exits automatically when a price floor breaks.",
    ],
    workedExample: {
      title: "Worked Example: Saving Slippage With a Limit + OCO Bracket",
      scenario:
        "A stock last traded at $100.00, but at the 9:30 AM open the spread widens to $99.50 Bid / $100.80 Ask.",
      steps: [
        "A blind Market Buy fills at $100.80 (+0.80% instant slippage).",
        "Instead, placing a Buy Limit at $99.75 waits for normal intraday liquidity and fills at $99.75—saving $1.05/share ($525 on 500 shares).",
        "Attaching an OCO bracket (Stop-Loss at $96.00, Take-Profit Limit at $107.25) locks in a clean 2:1 payoff before walking away.",
      ],
      takeaway:
        "Execution discipline is free money saved on every entry and exit.",
    },
    rules: [
      {
        heading: "1. Prefer Limit Orders Over Blind Market Orders",
        summary:
          "A limit order guarantees the maximum price you will pay, protecting you from thin liquidity and opening-bell spikes.",
      },
      {
        heading: "2. Attach Protective Stops at Entry",
        summary:
          "Pre-setting a stop-loss and take-profit bracket removes emotional hesitation once real capital is on the line.",
      },
      {
        heading: "3. Audit Slippage and Spreads",
        summary:
          "Even a 0.25% spread or poor fill compounds into thousands of dollars lost over dozens of annual trades.",
      },
    ],
    pitfalls: [
      {
        mistake: "Submitting Market Orders during the first 5 minutes after market open",
        fix: "Wait 15–30 minutes for spreads to normalize, or use a strict Limit Order.",
      },
      {
        mistake: "Confusing a Buy Limit with a Buy Stop",
        fix: "Buy Limit sits BELOW market price (buy cheaper); Buy Stop sits ABOVE market price (buy breakout).",
      },
      {
        mistake: "Forgetting to cancel an old pending order after taking a different trade",
        fix: "Use OCO (One-Cancels-Other) brackets so exits manage themselves.",
      },
    ],
    tableTitle: "Order Type Execution Cheat Sheet",
    tableHeaders: ["Order Type", "Price Guarantee", "Fill Guarantee", "Best Use Case"],
    tableRows: [
      ["Market Order", "No", "Immediate", "High-liquidity urgent exits"],
      ["Limit Order", "Yes (at or better)", "Only if price reaches limit", "Disciplined entries & targets"],
      ["Stop Order", "No (becomes market)", "Triggers at stop price", "Hard downside protection"],
    ],
    faqs: [
      {
        q: "What happens if my Limit Order price is never reached?",
        a: "It remains unfilled and expires (either at end of day for Day orders, or after 60–90 days for GTC). Missing a chase is often a gift.",
      },
      {
        q: "Can I practice Limit and Stop orders without real money?",
        a: "Yes—our Trading Lab simulates Market, Limit, Stop, and OCO bracket execution bar-by-bar.",
      },
    ],
  },
  {
    slug: "day-trading-for-beginners",
    title: "Day Trading for Beginners: The Survival Math",
    subtitle: "Why 90% fail early — and the exact risk rules pros use to last.",
    sourceTradition: "Intraday Risk Control & Statistical Edge",
    readTime: "6 min · visual + worked math",
    axiom:
      "Your first job as a day trader is not to make money; it is to protect your seat at the table for 1,000 trades.",
    diagramType: "asymmetry",
    regimeId: "momentum-breakout-2023",
    regimeLabel: "Practice Intraday/Swing Execution",
    deepAnalysis: [
      "Academic studies of retail day traders consistently show that over 80%–90% lose money in their first year—not because technical patterns are impossible, but because beginners treat active trading like a slot machine. They oversize positions, skip stop-losses, and trade out of boredom.",
      "The minority who survive treat trading as an unemotional probability business. They trade a single repeatable setup, risk a fixed 0.5%–1% per attempt, enforce a hard daily loss limit, and track every trade's Profit Factor and R-multiple in a ledger.",
    ],
    workedExample: {
      title: "Worked Example: Why a Daily Max-Loss Rule Saves Accounts",
      scenario:
        "A $100,000 trader risks 1% ($1,000) per trade with a strict 2% (-$2,000) daily stop rule.",
      steps: [
        "Morning trade #1 stops out (-$1,000). Morning trade #2 stops out (-$1,000).",
        "Daily loss limit (-$2,000) triggers automatically: platform locks out further trades for the day.",
        "Instead of 'revenge trading' 8 more times and losing -$12,000 on tilt, the trader returns fresh tomorrow with 98% of capital intact.",
      ],
      takeaway:
        "Most blowups happen on a single emotional afternoon, not across a whole year.",
    },
    rules: [
      {
        heading: "1. Practice 100+ Simulated Trades First",
        summary:
          "Never fund a live intraday account until you have logged a positive profit factor across at least 100 simulated trades.",
      },
      {
        heading: "2. Enforce a Daily Max Loss Limit",
        summary:
          "Shut down your terminal for the day if you lose 2%–3% of equity. Tilt destroys weeks of discipline in one afternoon.",
      },
      {
        heading: "3. Require Minimum 2:1 Reward-to-Risk",
        summary:
          "With a 2:1 payoff ratio, you only need to be right 34% of the time to break even before commissions.",
      },
    ],
    pitfalls: [
      {
        mistake: "Trading low-float penny stocks with huge spreads and halts",
        fix: "Stick to deep, liquid instruments (SPY, QQQ, major large-caps) where stops fill cleanly.",
      },
      {
        mistake: "Moving your stop-loss further away when price approaches it",
        fix: "Respect the original invalidation level; small losses are business expenses.",
      },
      {
        mistake: "Quitting simulation after 3 lucky winning trades",
        fix: "Require at least 100 simulated trades across both bull and bear regimes before risking real capital.",
      },
    ],
    tableTitle: "Beginner vs. Institutional Intraday Habits",
    tableHeaders: ["Dimension", "Typical Beginner", "Disciplined Operator"],
    tableRows: [
      ["Risk Per Trade", "5% – 20% (oversized)", "0.5% – 1.0% fixed"],
      ["Stop-Loss", "Mental / moved further away", "Hard OCO bracket at entry"],
      ["Daily Trade Count", "15+ (overtrading)", "1 – 3 A+ setups only"],
      ["Review Process", "Looks only at P&L", "Audits R-multiple & drawdown"],
    ],
    faqs: [
      {
        q: "How much capital does US Pattern Day Trader (PDT) rule require?",
        a: "FINRA rules require $25,000 minimum equity in a margin account to execute 4+ day trades within 5 business days (cash accounts are exempt if trading settled funds).",
      },
      {
        q: "Is swing trading better than day trading for people with full-time jobs?",
        a: "Often yes: holding positions for 3–15 days reduces spread drag, avoids PDT limits, and requires only 20 minutes of evening review.",
      },
    ],
  },
  {
    slug: "how-to-start-investing",
    title: "How to Start Investing From Zero",
    subtitle: "The 4-stage capital ladder that prevents forced selling.",
    sourceTradition: "Personal Balance Sheet Architecture",
    readTime: "5 min · visual + worked math",
    axiom:
      "The purpose of an emergency reserve is not to earn yield — it is to ensure you never sell stocks at the bottom.",
    diagramType: "capital-ladder",
    regimeId: "bear-capitulation-2008",
    regimeLabel: "Test Why Cash Reserves Matter",
    deepAnalysis: [
      "The biggest mistake new investors make is skipping straight to stocks before stabilizing their personal balance sheet. If you invest every spare dollar into equities with zero cash buffer, an unexpected car repair or layoff during a recession forces you to liquidate stocks at depressed prices—locking in permanent losses.",
      "Building wealth in the right sequence eliminates forced selling. First clear high-interest debt, second establish a 3–6 month cash buffer, third maximize tax-advantaged retirement accounts, and fourth build your flexible brokerage portfolio.",
    ],
    workedExample: {
      title: "Worked Example: Deploying $1,000/Month Surplus on the Ladder",
      scenario:
        "A household saves $1,000/month and has $4,000 in 22% APR credit card debt plus $0 in emergency savings.",
      steps: [
        "Months 1–4: Direct 100% ($1,000/mo) to wipe out the 22% APR debt—an instant, risk-free 22% return.",
        "Months 5–12: Build an $8,000 high-yield cash reserve (3–4 months of essential expenses).",
        "Month 13 onward: Automate $1,000/month into tax-advantaged index funds—knowing you will never be forced to sell in a crash.",
      ],
      takeaway:
        "Sequence beats speed: an unshakeable foundation lets you hold equities for decades.",
    },
    rules: [
      {
        heading: "1. Build a 3–6 Month Liquidity Floor First",
        summary:
          "High-yield cash reserves insulate your portfolio from job loss or medical surprises during bear markets.",
      },
      {
        heading: "2. Capture Employer Match & Tax Shelters",
        summary:
          "A 100% employer 401(k) match is an immediate guaranteed return no market strategy can rival.",
      },
      {
        heading: "3. Start Small, Stay Consistent",
        summary:
          "Starting with $100/month at age 25 beats starting with $1,000/month at age 45 due to compounding duration.",
      },
    ],
    pitfalls: [
      {
        mistake: "Investing in stocks while carrying 20%+ APR credit card balances",
        fix: "No reliable stock portfolio beats a guaranteed 20% after-tax debt cost.",
      },
      {
        mistake: "Leaving emergency cash in a 0.01% checking account",
        fix: "Park reserves in an FDIC-insured High-Yield Savings Account or short-term Treasury money market.",
      },
      {
        mistake: "Waiting for a 'market crash' before making your first contribution",
        fix: "Automate small monthly buys now; time in market beats timing the market.",
      },
    ],
    tableTitle: "Priority Order of Capital Deployment",
    tableHeaders: ["Priority", "Bucket", "Why It Comes Here"],
    tableRows: [
      ["1", "High-interest debt payoff (>8% APR)", "Guaranteed risk-free return"],
      ["2", "3–6 months liquid cash reserve", "Prevents panic liquidation"],
      ["3", "Tax-advantaged index accounts", "Compounds without annual tax drag"],
      ["4", "Taxable brokerage / active sleeve", "Flexible long-term wealth"],
    ],
    faqs: [
      {
        q: "Should I pay off a 4% mortgage early or invest in index funds?",
        a: "Mathematically, low-rate debt (<5%) often loses to long-term diversified equity compounding, though a split approach balances math and peace of mind.",
      },
      {
        q: "What if my employer doesn't offer a 401(k)?",
        a: "Open a Roth IRA or Traditional IRA at a low-cost brokerage to capture tax-advantaged compounding.",
      },
    ],
  },
  {
    slug: "how-to-buy-gold",
    title: "How to Buy Gold as a Portfolio Hedge",
    subtitle: "Physical bullion vs. ETFs — storing purchasing power, not chasing yield.",
    sourceTradition: "Monetary History & Real Asset Allocation",
    readTime: "5 min · visual + worked math",
    axiom: "Gold does not pay interest because it is nobody else’s liability.",
    diagramType: "gold-hedge",
    regimeId: "range-mean-reversion",
    regimeLabel: "Trade Gold Range Regime (GLD)",
    deepAnalysis: [
      "Unlike equities or bonds, gold produces no earnings, dividends, or interest. That is not a flaw—it is the exact feature that makes gold a monetary hedge. Because gold is nobody else's promise to pay, it carries zero default risk during sovereign debt stress or currency debasement.",
      "However, allocating 100% to gold sacrifices decades of productive business compounding. Institutional allocators typically treat gold as a 5%–10% portfolio stabilizer—buying via low-spread physical-backed ETFs for liquidity, or sovereign bullion coins for long-term self-custody.",
    ],
    workedExample: {
      title: "Worked Example: 90/10 Equity-Gold Rebalancing Buffer",
      scenario:
        "A $100,000 portfolio holds 90% broad equities ($90,000) and 10% gold ($10,000) entering an inflationary shock.",
      steps: [
        "Equities drop 25% ($90,000 → $67,500) while gold rises 20% ($10,000 → $12,000). Total = $79,500.",
        "Gold is now 15.1% of the portfolio (above its 10% target).",
        "Rebalancing sells $4,050 of appreciated gold to buy discounted equities at the lows—mechanically buying low and selling high.",
      ],
      takeaway:
        "Gold works best not as a standalone bet, but as dry powder inside a rebalanced portfolio.",
    },
    rules: [
      {
        heading: "1. Treat Gold as Insurance (5%–10%), Not Growth",
        summary:
          "Gold produces no cash flow; its role is dampening portfolio drawdowns during currency debasement and geopolitical shocks.",
      },
      {
        heading: "2. Compare Dealer Premiums vs. ETF Expense",
        summary:
          "Physical coins carry 3%–8% dealer spreads, while liquid bullion ETFs trade at tight penny spreads with ~0.25%–0.40% annual fees.",
      },
      {
        heading: "3. Rebalance When Fear Peaks",
        summary:
          "Trim outsized gold gains during panics to buy discounted productive equities.",
      },
    ],
    pitfalls: [
      {
        mistake: "Buying high-markup 'collectible' or numismatic coins",
        fix: "Stick to standard 1 oz sovereign bullion (American Eagle, Maple Leaf) or low-fee ETFs.",
      },
      {
        mistake: "Expecting gold to compound like productive businesses",
        fix: "Gold preserves purchasing power over centuries; equities grow it.",
      },
      {
        mistake: "Panic-buying gold only after it has already surged 30% in headlines",
        fix: "Maintain a steady 5%–10% target weight and rebalance mechanically.",
      },
    ],
    tableTitle: "Ways to Hold Gold Exposure",
    tableHeaders: ["Vehicle", "Spread / Premium", "Liquidity", "Counterparty Risk"],
    tableRows: [
      ["Physical Bullion Coins", "3% – 8% dealer markup", "Moderate", "None (self-custody)"],
      ["Physical-Backed ETF (e.g. GLD/IAU)", "<0.05% bid-ask spread", "Instant (market hours)", "Custodian / Trust"],
      ["Gold Mining Equities", "Market spread", "High", "Operational & equity beta"],
    ],
    faqs: [
      {
        q: "Are gold ETFs taxed differently than stocks in the US?",
        a: "Physical-backed gold ETFs structured as grantor trusts are generally taxed at the higher collectibles capital gains rate (up to 28% long-term) in taxable accounts.",
      },
      {
        q: "Should I buy gold bars or gold coins?",
        a: "Recognized 1 oz coins are easier to verify and resell in small increments, though larger bars carry slightly lower premiums over spot.",
      },
    ],
  },
  {
    slug: "how-to-invest-in-sp500",
    title: "How to Invest in the S&P 500",
    subtitle: "Why low-cost index compounding beats 85%+ of active funds over 15 years.",
    sourceTradition: "John Bogle · Arithmetic of Active vs. Passive",
    readTime: "6 min · visual + worked math",
    axiom:
      "In investing, you get what you don’t pay for. Costs compound just as relentlessly as returns.",
    diagramType: "index-fee-drag",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Replay Broad Index Recovery",
    deepAnalysis: [
      "The S&P 500 tracks 500 of the largest publicly traded US companies, weighted by market capitalization. Because winning companies automatically grow into larger weights while shrinking companies drop out of the index, the S&P 500 functions as a self-cleansing momentum engine of American corporate earnings.",
      "John Bogle proved a simple mathematical law: before costs, all investors together must earn the market return. After fees, turnover taxes, and advisory charges, the average active investor mathematically trails the low-cost index—explaining why S&P SPIVA scorecards consistently show 85%+ of active large-cap funds underperforming over 15-year periods.",
    ],
    workedExample: {
      title: "Worked Example: The Silent Cost of a 1.50% Annual Fee",
      scenario:
        "Two investors start with $100,000 and add $500/month for 25 years, both earning an identical 8.5% gross market return.",
      steps: [
        "Investor A buys a 0.03% S&P 500 index ETF (net 8.47%): ending balance reaches $1,006,265.",
        "Investor B buys an active fund charging 1.50% annually (net 7.00%): ending balance reaches $661,436.",
        "A seemingly tiny 1.47% annual fee gap transfers $344,829 of Investor B's retirement wealth to fund managers.",
      ],
      takeaway:
        "Minimizing expense ratios is the highest-certainty edge available to any investor.",
    },
    rules: [
      {
        heading: "1. Minimize Expense Ratios Below 0.05%",
        summary:
          "A 1.5% annual management fee silently consumes over 30% of your ending wealth over a 25-year horizon.",
      },
      {
        heading: "2. Reinvest Every Dividend Automatically",
        summary:
          "Historically, reinvested dividends account for roughly a third of total S&P 500 long-term return.",
      },
      {
        heading: "3. Never Time the Macro Headlines",
        summary:
          "Missing just the 10 best market days in a decade—which often occur right after the worst days—cuts total returns in half.",
      },
    ],
    pitfalls: [
      {
        mistake: "Buying multiple overlapping S&P 500 funds thinking it adds diversification",
        fix: "Holding SPY, VOO, and IVV owns the exact same 500 companies; one low-fee fund is enough.",
      },
      {
        mistake: "Stopping automatic contributions during bear markets",
        fix: "Bear market contributions buy the most shares per dollar and drive future recovery gains.",
      },
      {
        mistake: "Judging S&P 500 performance over a 6-month window",
        fix: "Equities require a 5–10+ year horizon to smooth out cyclical recessions.",
      },
    ],
    tableTitle: "25-Year Impact of Annual Fees ($100k + $500/mo @ 8.5% Gross)",
    tableHeaders: ["Annual Fee", "Ending Balance", "Wealth Lost to Fees"],
    tableRows: [
      ["0.03% (Index ETF)", "$1,006,265", "$6,420"],
      ["0.50% (Mid-Fee Fund)", "$901,110", "$111,575"],
      ["1.50% (High-Fee Fund)", "$661,436", "$351,249"],
    ],
    faqs: [
      {
        q: "What is the difference between SPY, VOO, and IVV?",
        a: "All three track the S&P 500. VOO and IVV charge 0.03% for long-term buy-and-hold investors, while SPY charges ~0.09% and has the deepest options/intraday liquidity.",
      },
      {
        q: "Is the S&P 500 diversified enough on its own?",
        a: "It covers ~80% of US market cap across all major sectors, though many investors pair it with international equities or Treasuries depending on age and risk tolerance.",
      },
    ],
  },
  {
    slug: "quantitative-trading",
    title: "Quantitative Trading: Rules Over Intuition",
    subtitle: "Replacing gut feelings with testable hypotheses, slippage math, and risk parity.",
    sourceTradition: "Jim Simons & Systematic Trading Architecture",
    readTime: "6 min · visual + worked math",
    axiom:
      "If you cannot write down your entry, exit, and position-sizing rule in plain math, you do not have a strategy—you have a mood.",
    diagramType: "systematic-edge",
    regimeId: "momentum-breakout-2023",
    regimeLabel: "Test Systematic Rules in Trading Lab",
    deepAnalysis: [
      "Quantitative trading removes human ego from market execution. Instead of staring at headlines and guessing where price might go next, a quantitative approach translates an observable market behavior—such as trend persistence, mean reversion, or volatility compression—into explicit rules that can be tested across hundreds of historical bars.",
      "The amateur trap in systematic trading is overfitting: tweaking indicator parameters until a backtest looks perfect on past data, only to fail immediately live. Robust quant models use simple parameters, reserve out-of-sample data for validation, and deduct realistic bid-ask slippage on every simulated fill.",
    ],
    workedExample: {
      title: "Worked Example: Why 2 bps Slippage Changes Strategy Viability",
      scenario:
        "Two systematic strategies both report +0.30% gross average profit per trade across 500 historical signals.",
      steps: [
        "Strategy A (High-Turnover Scalp) trades 500 times/year with 0.20% round-trip spread + slippage cost: net edge drops to +0.10% (vulnerable to regime shifts).",
        "Strategy B (Multi-Day Trend) trades 60 times/year with +1.80% average gross win on fewer trades: 0.20% round-trip cost barely dents net expectancy.",
        "Accounting for friction before going live prevents 'paper-millionaire' strategies from bleeding out in real markets.",
      ],
      takeaway:
        "Simpler rules with lower turnover survive real-world execution costs far better than hyper-active models.",
    },
    rules: [
      {
        heading: "1. Define Every Parameter Before Testing",
        summary:
          "Write down entry trigger, stop-loss distance, and take-profit rule before looking at equity curves.",
      },
      {
        heading: "2. Always Include Slippage & Commissions",
        summary:
          "A strategy that only works at zero friction is an illusion; model at least 2–5 bps per side.",
      },
      {
        heading: "3. Test Across Multiple Regimes",
        summary:
          "A trend rule that shines in 2023 must also survive choppy 2015-style ranges without catastrophic drawdown.",
      },
    ],
    pitfalls: [
      {
        mistake: "Curve-fitting 6 indicators until historical win rate hits 85%",
        fix: "Limit rules to 1–2 core signals (e.g., trend filter + volatility stop) and test out-of-sample.",
      },
      {
        mistake: "Overriding a systematic stop-loss manually 'just this once'",
        fix: "Manual overrides invalidate the statistical sample you tested.",
      },
      {
        mistake: "Ignoring correlation across simultaneous positions",
        fix: "Cap total portfolio heat so 5 correlated tech longs don't act like one 5× leveraged bet.",
      },
    ],
    tableTitle: "Discretionary vs. Systematic Execution",
    tableHeaders: ["Dimension", "Discretionary Trading", "Quantitative / Systematic"],
    tableRows: [
      ["Decision Trigger", "Chart reading + intuition", "Explicit mathematical rule"],
      ["Backtesting", "Hard to verify objectively", "Testable across 1,000+ bars"],
      ["Emotional Stress", "High during drawdowns", "Low (pre-defined execution)"],
      ["Primary Risk", "Tilt & inconsistency", "Overfitting & regime shift"],
    ],
    faqs: [
      {
        q: "Do I need a PhD in math to use quantitative discipline?",
        a: "No. Tracking Profit Factor, Expectancy, R-multiples, and fixed 1% volatility sizing already puts you ahead of 90% of retail traders.",
      },
      {
        q: "Where can I test systematic rules without coding?",
        a: "Use our Trading Practice Lab with SMA(20), EMA(50), Bollinger Bands, RSI(14), and 6 distinct market regimes.",
      },
    ],
  },
  {
    slug: "private-credit-explained",
    title: "Private Credit Explained: Yield vs. Illiquidity",
    subtitle: "Why non-bank corporate lending pays 9%–12% — and what the catch is.",
    sourceTradition: "Fixed Income & Credit Underwriting",
    readTime: "5 min · visual + worked math",
    axiom:
      "In credit markets, extra yield is never free; you are being paid to accept either default risk or illiquidity.",
    diagramType: "credit-yield-risk",
    regimeId: "rate-tightening-2022",
    regimeLabel: "Practice Rate-Tightening Regime",
    deepAnalysis: [
      "Private credit refers to loans negotiated directly between non-bank lenders (such as private debt funds or Business Development Companies) and mid-sized companies, bypassing public bond markets. Because banks pulled back from middle-market lending after 2008 regulations, private credit grew into a trillion-dollar institutional asset class.",
      "Most private credit loans carry floating interest rates (benchmarked to SOFR plus a 5%–7% spread), meaning yields rise when central banks hike rates. The tradeoff is illiquidity and credit risk: if a borrower's cash flow weakens under higher interest costs, defaults rise and investors cannot exit quickly without taking a discount.",
    ],
    workedExample: {
      title: "Worked Example: Gross Yield vs. Net Return After Defaults",
      scenario:
        "A private credit portfolio lends $100,000 across diversified senior-secured corporate loans yielding 10.5% gross.",
      steps: [
        "Gross annual interest income = $10,500 (10.5%).",
        "Management & servicing fees (~1.5%) reduce gross yield by $1,500 → $9,000.",
        "Annualized credit losses (2.0% default rate × 50% recovery = 1.0% net loss) deduct $1,000 → $8,000 net (8.0%) before taxes.",
      ],
      takeaway:
        "Always evaluate private credit on net-of-fee, net-of-loss yield—not headline coupon rates.",
    },
    rules: [
      {
        heading: "1. Prioritize First-Lien Senior Secured Debt",
        summary:
          "Senior lenders stand first in line for collateral recovery if a borrower restructures.",
      },
      {
        heading: "2. Match Lockup Terms to Your Horizon",
        summary:
          "Never put short-term emergency funds into semi-liquid credit vehicles with quarterly redemption gates.",
      },
      {
        heading: "3. Stress-Test Interest Coverage",
        summary:
          "Floating-rate borrowers must generate at least 2× EBITDA-to-interest coverage to survive rate spikes.",
      },
    ],
    pitfalls: [
      {
        mistake: "Comparing a 10% illiquid credit yield directly to a 4.5% risk-free T-Bill",
        fix: "Subtract fees, expected defaults, and ordinary income tax drag to see the true spread.",
      },
      {
        mistake: "Concentrating in a single borrower or cyclical sector",
        fix: "Require diversification across 50+ underlying borrowers and defensive industries.",
      },
      {
        mistake: "Assuming stable 'mark-to-model' prices mean zero volatility",
        fix: "Private loans don't trade daily, which hides economic risk until defaults surface.",
      },
    ],
    tableTitle: "Fixed Income Spectrum Compared",
    tableHeaders: ["Instrument", "Typical Yield Range", "Liquidity", "Primary Risk"],
    tableRows: [
      ["US Treasury Bills", "4.0% – 5.0%", "Daily (instant)", "Reinvestment rate risk"],
      ["Investment-Grade Bonds", "4.8% – 5.8%", "Daily (ETF/bond)", "Duration / interest rates"],
      ["Senior Private Credit", "8.5% – 11.5%", "Quarterly / multi-year", "Borrower default & illiquidity"],
    ],
    faqs: [
      {
        q: "How do individual investors access private credit?",
        a: "Usually through publicly traded Business Development Companies (BDCs), interval funds, or private wealth platforms for accredited investors.",
      },
      {
        q: "Why does private credit perform well when rates rise?",
        a: "Because most loans are floating-rate, coupon payments reset upward with benchmark rates—unlike fixed-rate long bonds.",
      },
    ],
  },
  {
    slug: "peer-to-peer-lending",
    title: "Peer-to-Peer Lending: Net Return Arithmetic",
    subtitle: "Why advertised 12% borrower rates often net 4%–6% after charge-offs.",
    sourceTradition: "Consumer Credit & Loss-Adjusted Yield",
    readTime: "5 min · visual + worked math",
    axiom:
      "In unsecured consumer lending, your return is determined not by the interest rate you charge, but by the principal that comes back.",
    diagramType: "credit-yield-risk",
    regimeId: "bear-capitulation-2008",
    regimeLabel: "Test Recession Risk in Trading Lab",
    deepAnalysis: [
      "Peer-to-peer (P2P) and marketplace lending platforms connect individual or institutional lenders directly with consumer or small-business borrowers. On the surface, a 12%–15% borrower APR looks far more attractive than a savings account or Treasury bill.",
      "However, unsecured consumer loans carry steep default rates—especially when unemployment rises. Because a single defaulted $1,000 loan wipes out the interest earned on ten performing loans, P2P lending requires extreme diversification across hundreds of small notes and realistic modeling of charge-off rates.",
    ],
    workedExample: {
      title: "Worked Example: Why 14% APR Can Net Under 6%",
      scenario:
        "You allocate $10,000 across 200 unsecured consumer notes ($50 each) at an average 14.0% borrower interest rate.",
      steps: [
        "Gross interest collected on performing notes ≈ $1,300 (13.0%).",
        "Platform servicing fees (1.0%) deduct $100.",
        "Annualized defaults/charge-offs (6.5% net of recoveries) deduct $650 → Net pre-tax return = $550 (5.5%).",
      ],
      takeaway:
        "When net unsecured credit return approaches risk-free Treasury yields, you are taking recession risk without being paid for it.",
    },
    rules: [
      {
        heading: "1. Cap Single-Note Exposure at <1%",
        summary:
          "Never put $1,000 into 10 loans; spread capital across 100+ notes so one default is noise.",
      },
      {
        heading: "2. Model Recession Charge-Offs",
        summary:
          "A 3% default rate in a boom can double to 7%–9% during an economic downturn.",
      },
      {
        heading: "3. Compare Against Risk-Free Treasuries",
        summary:
          "If net expected yield isn't at least 3%–4% above US T-Bills, pass on unsecured credit.",
      },
    ],
    pitfalls: [
      {
        mistake: "Chasing 'High-Yield Grade E' borrowers at 22% APR",
        fix: "Subprime tiers often suffer 15%+ default rates that produce lower net returns than prime tiers.",
      },
      {
        mistake: "Forgetting that interest is taxed as ordinary income",
        fix: "Unlike long-term stock gains, credit interest is taxed at your marginal income bracket—and capital loss deductions on defaults are capped.",
      },
      {
        mistake: "Assuming you can withdraw principal early",
        fix: "Most P2P notes are 3–5 year amortizing loans with thin or nonexistent secondary markets.",
      },
    ],
    tableTitle: "Headline APR vs. Realistic Net Return",
    tableHeaders: ["Credit Tier", "Headline APR", "Est. Annual Charge-Offs", "Net Pre-Tax Yield"],
    tableRows: [
      ["Prime (720+ FICO)", "9.0% – 11.0%", "2.0% – 3.0%", "~5.5% – 7.0%"],
      ["Near-Prime (660–719)", "13.0% – 16.0%", "5.5% – 7.5%", "~5.0% – 7.5%"],
      ["Subprime (<660)", "19.0% – 24.0%", "12.0% – 16.0%", "~3.0% – 6.0%"],
    ],
    faqs: [
      {
        q: "Is peer-to-peer lending FDIC insured?",
        a: "No. Unlike bank savings accounts, P2P loans are unsecured obligations of individual borrowers and carry full principal loss risk.",
      },
      {
        q: "What happens if the lending platform goes bankrupt?",
        a: "Most platforms use a backup loan servicer, but recoveries can be delayed or impaired during platform insolvency.",
      },
    ],
  },
  {
    slug: "swing-trading-strategy",
    title: "Swing Trading: Capturing 3-to-20 Day Moves",
    subtitle: "How part-time traders capture institutional trends without staring at 1-minute charts.",
    sourceTradition: "Nicolas Darvas & William O'Neil · Momentum Structure",
    readTime: "6 min · visual + worked math",
    axiom:
      "Big money is not made in the 5-minute noise; it is made by sitting patiently through multi-day institutional accumulation.",
    diagramType: "asymmetry",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Practice Swing Trading in Trading Lab",
    deepAnalysis: [
      "Swing trading targets price swings lasting from 3 days to several weeks on daily charts. Unlike day trading, swing trading does not require 6 hours of screen time or $25,000 Pattern Day Trader (PDT) minimums—making it practical for professionals with full-time careers.",
      "The core edge in swing trading comes from aligning with the primary trend (e.g., price above rising SMA 20 and EMA 50) and entering on controlled pullbacks or tight volatility breakouts where a clear stop-loss sits just below recent swing support.",
    ],
    workedExample: {
      title: "Worked Example: Sizing a 10-Day Swing Trade on QQQ",
      scenario:
        "Your account is $100,000, risk per trade is 1% ($1,000), QQQ breaks out at $230.00, and logical swing support sits at $222.00.",
      steps: [
        "Stop distance = $230.00 − $222.00 = $8.00/share.",
        "Exact position size = $1,000 ÷ $8.00 = 125 shares ($28,750 position value).",
        "Setting a 2.5R Take-Profit Limit at $250.00 yields +$2,500 if right, vs. -$1,000 if wrong.",
      ],
      takeaway:
        "Daily-chart swing trading lets you pre-plan every entry, stop, and target each evening in 15 minutes.",
    },
    rules: [
      {
        heading: "1. Trade With the 20/50 Moving Average Alignment",
        summary:
          "Focus long setups when price holds above a rising EMA 50; step aside or short when both slope downward.",
      },
      {
        heading: "2. Avoid Holding Through Binary Earnings",
        summary:
          "Single-stock earnings can gap 15%–25% overnight straight through your stop-loss.",
      },
      {
        heading: "3. Trail Stops Below Higher Lows",
        summary:
          "Once a swing reaches +2R, raise your stop to breakeven and trail behind daily structure.",
      },
    ],
    pitfalls: [
      {
        mistake: "Checking 1-minute candles every 10 minutes on a daily-chart swing",
        fix: "Manage daily-chart trades on daily closes; intraday noise triggers premature panic exits.",
      },
      {
        mistake: "Holding 5 highly correlated stocks at 2% risk each",
        fix: "Cap combined sector risk so one macro headline cannot trigger a -10% portfolio gap.",
      },
      {
        mistake: "Chasing extended stocks that are 15%+ above their SMA 20",
        fix: "Wait for orderly pullbacks or tight consolidations where risk-to-reward is favorable.",
      },
    ],
    tableTitle: "Day Trading vs. Swing Trading vs. Investing",
    tableHeaders: ["Style", "Holding Period", "Primary Chart", "Daily Screen Time"],
    tableRows: [
      ["Day Trading", "Minutes – Hours", "1m / 5m / 15m", "3 – 6 hours"],
      ["Swing Trading", "3 – 20 Days", "Daily / 4-Hour", "15 – 30 minutes"],
      ["Core Investing", "Years – Decades", "Weekly / Monthly", "15 min / quarter"],
    ],
    faqs: [
      {
        q: "Does the $25,000 Pattern Day Trader rule apply to swing trading?",
        a: "No. Because you hold positions overnight and close on a future day, swing trades do not count as day trades.",
      },
      {
        q: "Which indicators work best for swing trading?",
        a: "Simple trend & momentum tools—SMA 20, EMA 50, Bollinger Bands, and RSI(14)—all available in our Trading Lab.",
      },
    ],
  },
  {
    slug: "options-trading-for-beginners",
    title: "Options Trading for Beginners: Calls, Puts & Theta",
    subtitle: "How option contracts price time, volatility, and asymmetric risk — without the jargon.",
    sourceTradition: "Derivatives Mechanics & Volatility Pricing",
    readTime: "7 min · visual + worked math",
    axiom:
      "An option is not a lottery ticket; it is a decaying insurance contract whose price depends on direction, time, and volatility.",
    diagramType: "options-payoff",
    regimeId: "momentum-breakout-2023",
    regimeLabel: "Practice Stock Trend Structure First",
    deepAnalysis: [
      "Every standard US equity option contract controls 100 shares of the underlying stock until a fixed expiration date. A Call option gives the buyer the right (not the obligation) to buy 100 shares at a set strike price; a Put option gives the buyer the right to sell 100 shares at the strike price.",
      "Beginners lose money in options primarily because they ignore Theta (time decay) and Implied Volatility (IV). Even if you guess the stock's direction correctly, overpaying for an out-of-the-money weekly option right before expiration or earnings can still lose money as time value evaporates.",
    ],
    workedExample: {
      title: "Worked Example: Buying a $100 Call for $4.00 ($400 Total Risk)",
      scenario:
        "A stock trades at $100. You buy 1 Call contract (100 shares) at the $100 strike expiring in 45 days for $4.00/share ($400 cash cost).",
      steps: [
        "Maximum possible loss = $400 (if the stock finishes at or below $100 at expiration).",
        "Break-even price at expiration = $100 strike + $4.00 premium = $104.00.",
        "If the stock rallies to $114.00 by expiration, intrinsic value is $14.00/share ($1,400) → +$1,000 net profit (+250% return on $400 risk).",
      ],
      takeaway:
        "Buying options caps dollar downside at the premium paid, but requires beating both the strike and time decay.",
    },
    rules: [
      {
        heading: "1. Master Spot Equity Risk Before Leverage",
        summary:
          "Because 1 contract equals 100 shares of notional exposure, learn position sizing on shares in our Trading Lab first.",
      },
      {
        heading: "2. Give Yourself Time (30–60+ Days to Expiration)",
        summary:
          "Time decay (Theta) accelerates sharply in the final 21 days; avoid 0DTE weekly gambles.",
      },
      {
        heading: "3. Never Risk More Than 1%–2% on Long Options",
        summary:
          "An option can lose 100% of its premium; treat the entire purchase price as your 1R stop.",
      },
    ],
    pitfalls: [
      {
        mistake: "Buying cheap far-out-of-the-money calls expiring this Friday",
        fix: "High-probability setups use in-the-money or at-the-money contracts with 45+ days of time.",
      },
      {
        mistake: "Holding long options through earnings without understanding IV Crush",
        fix: "Implied volatility collapses the morning after earnings, often hurting both call and put buyers.",
      },
      {
        mistake: "Selling naked (uncovered) calls with unlimited loss potential",
        fix: "Only sell covered calls against 100 shares you already own, or use defined-risk spreads.",
      },
    ],
    tableTitle: "The Four Core Option Positions",
    tableHeaders: ["Position", "Market View", "Max Loss", "Time Decay (Theta)"],
    tableRows: [
      ["Long Call", "Bullish", "Premium paid", "Works against you"],
      ["Long Put", "Bearish / Hedge", "Premium paid", "Works against you"],
      ["Covered Call", "Neutral to mildly bullish", "Stock downside minus premium", "Works in your favor"],
      ["Cash-Secured Put", "Willing to buy at lower price", "Strike × 100 minus premium", "Works in your favor"],
    ],
    faqs: [
      {
        q: "How much money do I need to start trading options?",
        a: "Buying single defined-risk calls or puts can cost $100–$500 per contract, while covered calls require owning 100 shares of the stock.",
      },
      {
        q: "What is the safest beginner options strategy?",
        a: "Covered calls on shares you already plan to hold long-term, or cash-secured puts at a price where you genuinely want to own the stock.",
      },
    ],
  },
  {
    slug: "how-to-read-candlestick-charts",
    title: "How to Read Candlestick Charts Like an Operator",
    subtitle: "Reading Open, High, Low, Close, rejection wicks, and volume — without memorizing 50 pattern names.",
    sourceTradition: "Japanese Candlestick Price Action & Volume Analysis",
    readTime: "6 min · visual + worked math",
    axiom:
      "A candlestick is not a magic prediction; it is a real-time footprint of who won the battle between buyers and sellers.",
    diagramType: "candlestick-anatomy",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Read Live Candles in Trading Lab",
    deepAnalysis: [
      "Originating in 18th-century Japanese rice markets, candlestick charts pack four data points into a single visual bar: Open, High, Low, and Close (OHLC). The thick rectangle (the real body) shows the distance between Open and Close, while the thin vertical lines (wicks or shadows) show the extremes tested during the session.",
      "You do not need to memorize dozens of exotic pattern names. Focus on two structural truths: body size shows conviction (large green/red bodies show one side dominated), and long wicks show rejection (price pushed into a level and snapped back violently).",
    ],
    workedExample: {
      title: "Worked Example: Reading a Bullish Rejection Wick at Support",
      scenario:
        "After a 5-day pullback to $195 support, a stock opens at $196.00, drops intraday to $190.50, then rallies to close at $198.20 on 2× average volume.",
      steps: [
        "The $5.50 lower wick ($196.00 down to $190.50) proves sellers tried to break $195 and failed.",
        "The green body closing near the session high ($198.20) confirms buyers absorbed all supply.",
        "A trader enters above $198.50 with a logical Stop-Loss just below the wick low ($190.20).",
      ],
      takeaway:
        "Wicks at key support or resistance give you exact, objective places to put your stop-loss.",
    },
    rules: [
      {
        heading: "1. Read Location Before Pattern Shape",
        summary:
          "A hammer candle in the middle of nowhere means little; a hammer rejecting a 50-day EMA or prior low carries real information.",
      },
      {
        heading: "2. Confirm Breakouts With Volume",
        summary:
          "A wide green candle on 1.5×–2× normal volume signals institutional participation; low-volume breakouts fail frequently.",
      },
      {
        heading: "3. Wait for the Candle to Close",
        summary:
          "Intraday candles change shape until the closing bell; make decisions on confirmed closes.",
      },
    ],
    pitfalls: [
      {
        mistake: "Trading single candles in isolation without checking the broader trend",
        fix: "Always pair candle reading with SMA 20 / EMA 50 trend direction.",
      },
      {
        mistake: "Entering before a candle closes, only to watch a breakout turn into a rejection wick",
        fix: "Use our 'Step +1 Day' replay mode in the Trading Lab to train patience on closed bars.",
      },
      {
        mistake: "Overloading charts with 8 conflicting indicators that hide price",
        fix: "Keep charts clean: OHLC candles, volume histogram, and at most 1–2 moving averages.",
      },
    ],
    tableTitle: "Key Candlestick Signals Decoded",
    tableHeaders: ["Visual Footprint", "Buyer vs. Seller Story", "Tactical Meaning"],
    tableRows: [
      ["Wide Body, Tiny Wicks", "One side controlled open-to-close", "Strong trend momentum"],
      ["Long Lower Wick at Support", "Sellers pushed down, buyers snapped back", "Potential bullish reversal / floor"],
      ["Long Upper Wick at Resistance", "Buyers pushed up, sellers rejected highs", "Supply overhead / exhaustion"],
      ["Small Body (Doji / Spinning Top)", "Open ≈ Close after tug-of-war", "Indecision / pause before next leg"],
    ],
    faqs: [
      {
        q: "What timeframe is best for learning candlestick charts?",
        a: "Daily (1D) charts are the cleanest: they filter out algorithmic noise and align with institutional order flow.",
      },
      {
        q: "Where can I practice reading candlesticks bar-by-bar?",
        a: "Our Trading Practice Lab replays 6 historical market regimes one daily candle at a time.",
      },
    ],
  },
  {
    slug: "risk-management-in-trading",
    title: "Risk Management in Trading: The Complete Playbook",
    subtitle: "Position sizing, portfolio heat, correlation limits, and drawdown circuit breakers.",
    sourceTradition: "Van Tharp & Institutional Risk Desks",
    readTime: "7 min · visual + worked math",
    axiom:
      "You cannot control whether the next trade wins or loses; you have 100% control over how much it can cost you.",
    diagramType: "drawdown",
    regimeId: "tech-bubble-2000",
    regimeLabel: "Test Risk Control in 2000 Bust",
    deepAnalysis: [
      "Most traders spend 90% of their energy hunting for a better entry indicator and 10% on risk management—when long-term survival depends on the exact reverse. Two traders with the exact same entry signals can end the year in opposite places: one up +28% with a -6% drawdown, the other blown up from oversizing.",
      "Complete risk management operates on three layers: trade-level risk (capping any single stop at 0.5%–1% of equity), portfolio heat (capping total combined open risk across all positions at 4%–6%), and equity-curve circuit breakers (halving size whenever drawdown hits -8%).",
    ],
    workedExample: {
      title: "Worked Example: Portfolio Heat Across 4 Open Trades",
      scenario:
        "You manage a $100,000 account and want to hold 4 simultaneous swing positions, each risking 1% ($1,000).",
      steps: [
        "Total Portfolio Heat = 4 trades × 1% = 4% ($4,000 max loss if every stop triggers).",
        "If all 4 positions are high-beta tech stocks (QQQ, NVDA, AMD, MSFT), a single Nasdaq gap down can hit all 4 stops at once (-4% in one morning).",
        "Diversifying across uncorrelated sectors (or capping correlated heat at 2%) keeps single-event risk under control.",
      ],
      takeaway:
        "Risk management is not just per-trade stops—it is controlling total correlated exposure.",
    },
    rules: [
      {
        heading: "1. Never Risk >1% on Any Single Setup",
        summary:
          "Use exact formula: Shares = (Equity × 0.01) ÷ |Entry − Stop|.",
      },
      {
        heading: "2. Cap Total Portfolio Heat at 5%",
        summary:
          "Never have more than 5% of total account equity exposed across all active stop-losses combined.",
      },
      {
        heading: "3. Install a Drawdown Circuit Breaker",
        summary:
          "If account equity falls 6%–8% from peak, automatically cut risk per trade from 1% to 0.5% until back in rhythm.",
      },
    ],
    pitfalls: [
      {
        mistake: "Using the same share count on a $20 volatile stock and a $200 low-volatility stock",
        fix: "Size by dollar stop distance, not arbitrary share counts.",
      },
      {
        mistake: "Stacking 3 leveraged positions in the same sector",
        fix: "Recognize that correlated assets move as one trade during market panics.",
      },
      {
        mistake: "Skipping stop-losses because 'I'll watch it on my screen'",
        fix: "Flash spikes and distractions happen; rest an OCO stop order on the exchange.",
      },
    ],
    tableTitle: "Account Survival Odds by Risk Per Trade (50% Win Rate, 1.5:1 R:R)",
    tableHeaders: ["Risk Per Trade", "10-Loss Streak Impact", "Risk of >30% Drawdown"],
    tableRows: [
      ["0.5%", "-4.9% drawdown", "Near zero (<0.1%)"],
      ["1.0%", "-9.6% drawdown", "Very low (<1%)"],
      ["2.0%", "-18.3% drawdown", "Moderate (~8%)"],
      ["5.0%", "-40.1% drawdown", "High (>45%)"],
    ],
    faqs: [
      {
        q: "What is the Kelly Criterion and should beginners use full Kelly?",
        a: "The Kelly formula calculates the mathematically optimal bet size for maximum growth, but full Kelly produces gut-wrenching drawdowns. Most pros use quarter-Kelly or a flat 1% rule.",
      },
      {
        q: "How can I audit my own risk management habits?",
        a: "Our Trading Lab's Quantitative Scorecard automatically grades your Stop-Loss usage, Profit Factor, and Max Drawdown.",
      },
    ],
  },
  {
    slug: "how-to-build-passive-income",
    title: "How to Build Passive Income With Real Capital Math",
    subtitle: "How much capital it actually takes to generate $1,000 to $5,000/month — without hype.",
    sourceTradition: "Cash-Flow Investing & Safe Withdrawal Arithmetic",
    readTime: "6 min · visual + worked math",
    axiom:
      "True passive income is simply the cash-flow yield of accumulated capital; the asset comes first, the income follows.",
    diagramType: "compounding",
    regimeId: "range-mean-reversion",
    regimeLabel: "Practice Capital Preservation",
    deepAnalysis: [
      "Social media treats 'passive income' as a magic loophole requiring zero capital. In reality, durable passive income comes from owning productive assets—Treasury bills, broad dividend/index portfolios, or rental equity—that distribute cash flow without your daily labor.",
      "Understanding the exact math removes false expectations and reveals the real lever: increasing your savings rate today and compounding it in low-cost vehicles until your portfolio's sustainable 4%–5% annual distribution covers your living expenses.",
    ],
    workedExample: {
      title: "Worked Example: Building $2,000/Month ($24,000/Year) in Passive Cash Flow",
      scenario:
        "You want $24,000/year in sustainable, inflation-adjusted cash flow using a conservative 4% withdrawal / dividend blend.",
      steps: [
        "Required Portfolio = $24,000 ÷ 0.04 = $600,000.",
        "Saving $1,200/month at an 8.5% annual return reaches ~$600,000 in roughly 18 years (or ~14 years with a $50,000 head start).",
        "At 4.5% Treasury/dividend yield, $600,000 generates $27,000/year—with principal intact.",
      ],
      takeaway:
        "Focus on growing your principal base first; yield-chasing 12% traps before building capital only delays freedom.",
    },
    rules: [
      {
        heading: "1. Build Principal Before Chasing High Yield",
        summary:
          "A 10% yield on $5,000 is $41/month; focus on career income, savings rate, and compounding growth first.",
      },
      {
        heading: "2. Anchor Sustainability at 4%–5% Real Yield",
        summary:
          "Assets paying >8%–10% often erode principal or carry severe default/dividend-cut risk.",
      },
      {
        heading: "3. Reinvest Distributions Until You Need Them",
        summary:
          "Turning on DRIP (Dividend Reinvestment) accelerates compounding exponentially during your accumulation years.",
      },
    ],
    pitfalls: [
      {
        mistake: "Buying 'yield-trap' stocks paying 11% dividends while their share price falls 15%/year",
        fix: "Evaluate Total Return (price appreciation + dividends), not dividend yield alone.",
      },
      {
        mistake: "Falling for 'guaranteed 3% per month' trading bots or schemes",
        fix: "If a return sounds too high to be true without risk, you are the yield.",
      },
      {
        mistake: "Ignoring taxes on ordinary interest vs. qualified dividends",
        fix: "Hold high-yield bonds/REITs inside tax-advantaged accounts (Roth IRA / 401k) when possible.",
      },
    ],
    tableTitle: "Capital Required by Monthly Passive Income Goal (at 4.5% Sustainable Yield)",
    tableHeaders: ["Monthly Income Goal", "Annual Income", "Capital Required (@ 4.5%)"],
    tableRows: [
      ["$500 / month", "$6,000 / year", "$133,333"],
      ["$1,000 / month", "$12,000 / year", "$266,667"],
      ["$2,500 / month", "$30,000 / year", "$666,667"],
      ["$5,000 / month", "$60,000 / year", "$1,333,333"],
    ],
    faqs: [
      {
        q: "What is the safest passive income asset in the US right now?",
        a: "Short-term US Treasury Bills (T-Bills) and FDIC-insured high-yield accounts carry the lowest principal risk, while broad equity index funds offer superior long-term inflation protection.",
      },
      {
        q: "How can I calculate my exact timeline to $2,000/month?",
        a: "Use our Compounding Engine and Retirement Planner in the Calculators tab to model your exact monthly contribution and 4% safe withdrawal.",
      },
    ],
  },
  {
    slug: "how-to-read-us-paystub",
    title: "How to Read a US Paystub Line-by-Line",
    subtitle: "Gross pay, FICA taxes, pre-tax 401(k) vs. Roth deductions, and why your net check looks smaller.",
    sourceTradition: "IRS.gov Payroll & FICA Tax Framework",
    readTime: "6 min · visual + worked math",
    axiom:
      "Every dollar contributed pre-tax to a 401(k) or HSA lowers your taxable income today while building your future net worth.",
    diagramType: "capital-ladder",
    regimeId: "range-mean-reversion",
    regimeLabel: "Practice Capital Preservation",
    deepAnalysis: [
      "Millions of US workers look only at the final direct-deposit number on their paycheck, missing thousands of dollars in annual tax optimization. A standard US paystub separates Gross Pay from Net Take-Home Pay across three buckets: pre-tax deductions (Traditional 401(k), HSA, medical premiums), mandatory FICA payroll taxes (6.2% Social Security up to the annual wage cap + 1.45% Medicare), and federal/state income tax withholding.",
      "Understanding the difference between pre-tax and post-tax deductions is the fastest legal raise available. Pre-tax 401(k) and HSA contributions come out before federal income tax is calculated, whereas Roth 401(k) contributions are deducted after tax so future retirement growth is 100% tax-free.",
    ],
    workedExample: {
      title: "Worked Example: Bi-Weekly $3,000 Gross Paycheck Breakdown",
      scenario:
        "A US employee earns $78,000/year ($3,000 gross bi-weekly) and contributes 6% ($180) to a Traditional 401(k) plus $100 to an HSA.",
      steps: [
        "Gross Pay: $3,000.00. Pre-tax deductions ($180 401(k) + $100 HSA) reduce federal taxable wages to $2,720.00.",
        "FICA Taxes on $3,000 (or HSA-adjusted wages): Social Security (6.2% = $186.00) + Medicare (1.45% = $43.50) = $229.50.",
        "Federal + State income tax withholding (~$340) leaves ~$2,150.50 Net Pay—while $280 + employer 401(k) match quietly builds wealth every two weeks.",
      ],
      takeaway:
        "Check your paystub every January to confirm your 401(k) match, HSA contribution, and W-4 withholding match your real tax bracket.",
    },
    rules: [
      {
        heading: "1. Never Leave Employer 401(k) Match on the Table",
        summary:
          "Confirm your paystub shows both your employee deferral and the company's matching contribution every pay period.",
      },
      {
        heading: "2. Use HSA Payroll Deductions for FICA Savings",
        summary:
          "Contributing to an HSA through payroll (Section 125) avoids federal income tax AND 7.65% FICA payroll tax.",
      },
      {
        heading: "3. Audit W-4 Withholding After Life Changes",
        summary:
          "Massive tax refunds mean you gave the IRS an interest-free loan all year; adjust your W-4 to keep cash working monthly.",
      },
    ],
    pitfalls: [
      {
        mistake: "Thinking a raise pushes all your income into a higher tax bracket",
        fix: "US federal brackets are marginal—only the dollars above each threshold are taxed at the higher rate.",
      },
      {
        mistake: "Confusing Gross YTD with Taxable YTD on Box 1 of your W-2",
        fix: "Pre-tax 401(k) and HSA contributions lower Box 1 taxable wages.",
      },
      {
        mistake: "Ignoring small recurring benefit deductions you no longer use",
        fix: "Review every line item during open enrollment each fall.",
      },
    ],
    tableTitle: "US Paystub Line Items Decoded (Primary Source: IRS.gov)",
    tableHeaders: ["Line Item", "Rate / Rule", "Reduces Federal Tax?"],
    tableRows: [
      ["Traditional 401(k) / 403(b)", "Up to annual IRS limit", "Yes (pre-tax)"],
      ["HSA (Payroll Section 125)", "Triple-tax-advantaged", "Yes (pre-tax + FICA exempt)"],
      ["Social Security (OASDI)", "6.2% up to annual wage cap", "Mandatory FICA"],
      ["Medicare", "1.45% (+0.9% above $200k single)", "Mandatory FICA"],
      ["Roth 401(k)", "Post-tax deferral", "No (tax-free at retirement)"],
    ],
    faqs: [
      {
        q: "Why does my W-2 Box 1 look lower than my salary?",
        a: "Box 1 excludes pre-tax deductions like Traditional 401(k), HSA, and employer health insurance premiums.",
      },
      {
        q: "What is the difference between FICA and Federal Income Tax?",
        a: "FICA funds Social Security (6.2%) and Medicare (1.45%) at flat rates, while Federal Income Tax is progressive across brackets.",
      },
    ],
  },
  {
    slug: "how-to-read-sec-10k",
    title: "How to Read a Company's SEC 10-K Report",
    subtitle: "Finding real revenue, free cash flow, debt maturities, and hidden risks directly on SEC.gov.",
    sourceTradition: "SEC.gov EDGAR & Benjamin Graham Fundamental Analysis",
    readTime: "7 min · visual + worked math",
    axiom:
      "Stock headlines tell stories; the audited 10-K filing tells the accounting truth.",
    diagramType: "margin",
    regimeId: "bear-capitulation-2008",
    regimeLabel: "Test Fundamental Discipline in 2008",
    deepAnalysis: [
      "Every US publicly traded company must file an annual Form 10-K with the Securities and Exchange Commission (free to read on SEC.gov EDGAR). While financial TV focuses on quarterly soundbites, serious investors read four specific sections of the 10-K: Item 1 (Business), Item 1A (Risk Factors), Item 7 (Management's Discussion & Analysis), and Item 8 (Audited Financial Statements).",
      "The fastest way to avoid corporate blowups is checking the Cash Flow Statement alongside the Balance Sheet. A company can report positive accounting 'Net Income' while burning real cash or piling on short-term debt. Free Cash Flow (Operating Cash Flow minus Capital Expenditures) reveals whether the business actually generates surplus cash for owners.",
    ],
    workedExample: {
      title: "Worked Example: Computing Real Free Cash Flow From Item 8",
      scenario:
        "A public company reports $1.2B in Net Income, $1.6B in Cash Flow from Operations, $450M in Capital Expenditures, and $3.0B in Long-Term Debt.",
      steps: [
        "Free Cash Flow (FCF) = $1.6B Operating Cash Flow − $450M CapEx = $1.15B.",
        "Net Debt = Total Debt ($3.0B) − Cash & Marketable Securities ($1.2B) = $1.8B.",
        "Debt-to-FCF Ratio = $1.8B ÷ $1.15B = 1.56 years (very healthy—could pay off all net debt in under 2 years of FCF).",
      ],
      takeaway:
        "Strong Free Cash Flow and low Net Debt-to-FCF protect shareholders during recessions.",
    },
    rules: [
      {
        heading: "1. Read Item 1A (Risk Factors) for Concentration",
        summary:
          "Check if one customer accounts for >15% of revenue or if major debt matures within 24 months.",
      },
      {
        heading: "2. Always Calculate Free Cash Flow",
        summary:
          "Operating Cash Flow minus CapEx is harder to manipulate than adjusted non-GAAP earnings.",
      },
      {
        heading: "3. Track Share Count Dilution Over 3 Years",
        summary:
          "Rising stock-based compensation that inflates share count 4%+ per year silently dilutes existing owners.",
      },
    ],
    pitfalls: [
      {
        mistake: "Relying only on 'Adjusted EBITDA' in company press releases",
        fix: "Verify GAAP Operating Income and Operating Cash Flow inside Item 8 of the 10-K.",
      },
      {
        mistake: "Skipping the Debt Maturity footnote",
        fix: "Companies with heavy refinancing due at higher interest rates face sudden margin compression.",
      },
      {
        mistake: "Buying a stock without reading how it actually makes money",
        fix: "Spend 20 minutes on Item 1 and Item 7 on SEC.gov before risking capital.",
      },
    ],
    tableTitle: "10-K Navigation Map (SEC.gov)",
    tableHeaders: ["10-K Section", "What It Contains", "What to Check First"],
    tableRows: [
      ["Item 1 · Business", "Products, revenue segments, competition", "Customer concentration & moat"],
      ["Item 1A · Risk Factors", "Legal, macro, and operational threats", "New risks added vs. prior year"],
      ["Item 7 · MD&A", "Management's explanation of results", "Why margins expanded or shrank"],
      ["Item 8 · Financials", "Income, Balance Sheet, Cash Flows", "FCF, Net Debt, and share count"],
    ],
    faqs: [
      {
        q: "Where can I read any US company's 10-K for free?",
        a: "Go to SEC.gov/edgar, search the company ticker, and filter by '10-K' (annual) or '10-Q' (quarterly).",
      },
      {
        q: "How long does it take to review a 10-K?",
        a: "Once you know where Item 1A, Item 7, and the Cash Flow Statement sit, a focused first-pass audit takes 25–35 minutes.",
      },
    ],
  },
  {
    slug: "us-dollar-waterfall",
    title: "The US Financial Order of Operations (Dollar Waterfall)",
    subtitle: "The exact 7-step sequence for deploying every spare US dollar for maximum after-tax wealth.",
    sourceTradition: "US Tax-Advantaged Capital Allocation Framework",
    readTime: "6 min · visual + worked math",
    axiom:
      "Where you put your next dollar—before you ever pick a ticker—determines 80% of your lifetime after-tax efficiency.",
    diagramType: "capital-ladder",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Test Long-Term Capital Discipline",
    deepAnalysis: [
      "Most Americans ask 'What stock should I buy?' before answering 'Which account should hold it?' Putting money into a taxable brokerage account while leaving a 100% employer 401(k) match untouched—or carrying 22% credit card debt—is like trying to fill a bucket with a hole in the bottom.",
      "The US Dollar Waterfall gives serious learners an unambiguous priority list: Starter Emergency Cash → Employer 401(k) Match → High-Interest Debt (>7%–8% APR) → Health Savings Account (HSA) → Roth IRA → Max 401(k) → Taxable Brokerage.",
    ],
    workedExample: {
      title: "Worked Example: Deploying $1,500/Month Surplus on the Waterfall",
      scenario:
        "You earn $85,000, have a 4% employer 401(k) match, an HSA-eligible health plan, and zero high-interest debt.",
      steps: [
        "Step 1–2: Contribute 4% ($283/mo) to 401(k) to capture the free $283/mo employer match (instant 100% return).",
        "Step 4–5: Direct ~$340/mo to max your HSA (triple tax-free) and ~$583/mo toward your Roth IRA annual limit.",
        "Step 6–7: Direct the remaining ~$294/mo back into your 401(k) or flexible taxable index ETF.",
      ],
      takeaway:
        "Capturing the 401(k) match, HSA triple tax shield, and Roth growth adds six figures in tax savings over 30 years.",
    },
    rules: [
      {
        heading: "1. Always Capture the Full 401(k) Match First",
        summary:
          "No stock or debt payoff beats an instant 50%–100% guaranteed employer match.",
      },
      {
        heading: "2. Kill Debt Above 7%–8% APR Relentlessly",
        summary:
          "Use our Pay Debt vs. Invest Calculator to verify when guaranteed debt payoff beats market returns.",
      },
      {
        heading: "3. Max HSA & Roth IRA Before Taxable Investing",
        summary:
          "Tax-free compounding in an HSA and Roth IRA eliminates decades of dividend and capital-gains drag.",
      },
    ],
    pitfalls: [
      {
        mistake: "Maxing a taxable brokerage account while skipping a Roth IRA",
        fix: "You pay annual dividend taxes in taxable accounts; Roth growth is tax-free.",
      },
      {
        mistake: "Spending your HSA every year on small co-pays instead of investing it",
        fix: "If cash flow allows, invest HSA funds in index ETFs and reimburse saved receipts years later tax-free.",
      },
      {
        mistake: "Investing 100% of cash with zero emergency buffer",
        fix: "Keep 3–6 months of essential expenses in high-yield cash or state-tax-exempt T-Bills.",
      },
    ],
    tableTitle: "The 7-Step US Dollar Waterfall",
    tableHeaders: ["Step", "Destination", "Economic Reason"],
    tableRows: [
      ["1", "Starter Emergency Cash (1–3 mo)", "Stops new credit card debt"],
      ["2", "401(k) up to Employer Match", "100% guaranteed immediate return"],
      ["3", "High-Interest Debt (>7%–8% APR)", "Guaranteed tax-free return"],
      ["4", "Full 3–6 Mo Reserve + HSA Max", "Triple tax advantage + stability"],
      ["5", "Roth IRA Max", "Tax-free compounding + flexible principal"],
      ["6–7", "Full 401(k) Max → Taxable ETFs", "Maximum long-term wealth velocity"],
    ],
    faqs: [
      {
        q: "Where do US Treasury Bills fit in the Waterfall?",
        a: "T-Bills are ideal for Step 1 and Step 4 emergency/short-term reserves—especially in high-tax states like CA, NY, or NJ.",
      },
      {
        q: "How do I decide between paying a 6% student loan or investing?",
        a: "Plug your exact APR and tax rate into our Pay Debt vs. Invest Calculator on /tools.",
      },
    ],
  },
  {
    slug: "treasury-bills-state-tax-edge",
    title: "High-Yield US Treasury Bills & The State-Tax Edge",
    subtitle: "Why T-Bills on TreasuryDirect or brokerages often beat High-Yield Savings Accounts after taxes.",
    sourceTradition: "TreasuryDirect.gov & US Sovereign Fixed Income",
    readTime: "5 min · visual + worked math",
    axiom:
      "What matters on your cash reserve is not the advertised APY—it is the yield you keep after federal, state, and local taxes.",
    diagramType: "credit-yield-risk",
    regimeId: "rate-tightening-2022",
    regimeLabel: "Explore Rate-Tightening Regime",
    deepAnalysis: [
      "Most savers park emergency cash in a High-Yield Savings Account (HYSA) without realizing that HYSA interest is taxed at both the federal level AND the state/local level. In high-tax states like California (up to 13.3%), New York (up to 10.9%+ NYC), or New Jersey, state taxes quietly shave 0.40%–0.60% off your cash yield.",
      "US Treasury Bills (4-week to 52-week maturities, backed by the full faith and credit of the US government via TreasuryDirect.gov or any major brokerage) are legally exempt from all state and local income taxes—giving savers a higher after-tax yield with sovereign safety.",
    ],
    workedExample: {
      title: "Worked Example: 4.50% T-Bill vs. 4.50% HYSA in California (9.3% State Bracket)",
      scenario:
        "You hold $50,000 in cash reserves in a 24% federal + 9.3% California state tax bracket.",
      steps: [
        "HYSA ($2,250 gross interest): Pay 24% federal ($540) + 9.3% state ($209) → Keep $1,501 net (3.00% after-tax).",
        "US T-Bill ($2,250 gross interest): Pay 24% federal ($540) + $0 state tax → Keep $1,710 net (3.42% after-tax).",
        "The T-Bill puts +$209/year extra in your pocket on the exact same headline 4.50% rate.",
      ],
      takeaway:
        "In any state with income tax, short-term T-Bills or Treasury Money Market funds deliver superior after-tax cash yield.",
    },
    rules: [
      {
        heading: "1. Ladder 4-Week or 13-Week T-Bills for Liquidity",
        summary:
          "Splitting cash into 4 weekly rungs gives you maturing cash every 7 days without sacrificing T-Bill yields.",
      },
      {
        heading: "2. Buy via Brokerage for Instant Secondary Liquidity",
        summary:
          "While TreasuryDirect.gov is free, buying T-Bills at a zero-commission brokerage lets you sell before maturity if needed.",
      },
      {
        heading: "3. Report State-Exempt Treasury Interest Properly",
        summary:
          "At tax time, verify your 1099-INT Box 3 (Interest on U.S. Savings Bonds & Treasury Obligations) is excluded on your state return.",
      },
    ],
    pitfalls: [
      {
        mistake: "Buying a 20-year Treasury bond thinking it is 'safe like a 3-month T-Bill'",
        fix: "Long-duration bonds drop sharply when interest rates rise; keep cash reserves in ≤ 6-month T-Bills.",
      },
      {
        mistake: "Forgetting to claim the state tax exemption on Treasury ETF dividends",
        fix: "Check your broker's year-end supplemental tax form for the exact percentage of US government interest.",
      },
      {
        mistake: "Leaving emergency cash in a 0.01% big-bank checking account",
        fix: "Move idle reserves to T-Bills or an FDIC-insured HYSA immediately.",
      },
    ],
    tableTitle: "Cash Reserve Vehicles Compared",
    tableHeaders: ["Vehicle", "State & Local Tax", "Liquidity", "Backing"],
    tableRows: [
      ["US T-Bills (4–26 wk)", "100% Exempt", "Weekly ladder / brokerage", "US Treasury"],
      ["Treasury Money Market / ETF (e.g. SGOV)", "Mostly Exempt", "T+1 / Market hours", "US Treasury"],
      ["High-Yield Savings (HYSA)", "Taxed as ordinary income", "1–3 business days", "FDIC ($250k limit)"],
    ],
    faqs: [
      {
        q: "What is the minimum amount to buy a T-Bill?",
        a: "Both TreasuryDirect.gov and most major US brokerages have a $100 minimum per T-Bill (or ~$100 per share for short-term Treasury ETFs).",
      },
      {
        q: "Can I lose money on a 3-month T-Bill?",
        a: "If held to maturity (13 weeks), principal and interest are backed by the US government with zero duration loss.",
      },
    ],
  },
];

export interface AcademyStage {
  level: 1 | 2 | 3 | 4;
  name: string;
  tagline: string;
}

export const ACADEMY_STAGES: AcademyStage[] = [
  {
    level: 1,
    name: "Level 1 · Survival & Foundation",
    tagline: "Cash reserves, risk arithmetic, drawdown protection, and escaping debt traps.",
  },
  {
    level: 2,
    name: "Level 2 · The American System",
    tagline: "Paystubs, FICA, US Dollar Waterfall, T-Bills, and tax-advantaged accounts.",
  },
  {
    level: 3,
    name: "Level 3 · Wealth & Investing",
    tagline: "S&P 500, SEC 10-K filings, Margin of Safety, and market execution.",
  },
  {
    level: 4,
    name: "Level 4 · Mastery & Trading",
    tagline: "Candlesticks, asymmetric payoffs, swing/day/options risk, and quantitative edge.",
  },
];

export const ENTRY_LEVEL_MAP: Record<string, 1 | 2 | 3 | 4> = {
  "asymmetry-of-drawdown": 1,
  "how-to-start-investing": 1,
  "eighth-wonder-compounding": 1,
  "how-to-build-passive-income": 1,
  "how-to-read-us-paystub": 2,
  "us-dollar-waterfall": 2,
  "treasury-bills-state-tax-edge": 2,
  "how-to-invest-in-stocks": 3,
  "how-to-invest-in-sp500": 3,
  "margin-of-safety": 3,
  "how-to-read-sec-10k": 3,
  "how-to-buy-gold": 3,
  "private-credit-explained": 3,
  "peer-to-peer-lending": 3,
  "how-to-buy-stocks": 4,
  "how-to-read-candlestick-charts": 4,
  "asymmetric-payoffs": 4,
  "risk-management-in-trading": 4,
  "swing-trading-strategy": 4,
  "day-trading-for-beginners": 4,
  "options-trading-for-beginners": 4,
  "quantitative-trading": 4,
};

export function getCompendiumEntry(slug: string): CompendiumEntry | undefined {
  return COMPENDIUM_ENTRIES.find((e) => e.slug === slug);
}
