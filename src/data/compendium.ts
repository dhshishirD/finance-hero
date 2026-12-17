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
  | "candlestick-anatomy"
  | "w2-anatomy"
  | "loan-estimate-junk-fees"
  | "tax-form-1099b";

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
  academicCitations?: {
    authors: string;
    year: string;
    title: string;
    journal: string;
    finding: string;
  }[];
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
  // Adding academic citations below via shared lookup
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
  {
    slug: "how-to-fill-out-form-w4",
    title: "How to Fill Out a Form W-4 Correctly",
    subtitle: "Setting IRS payroll withholding accurately so you neither owe a surprise bill nor give an interest-free loan.",
    sourceTradition: "IRS.gov Form W-4 & Withholding Framework",
    readTime: "6 min · visual + worked math",
    axiom:
      "Form W-4 does not change how much tax you owe for the year—it only controls how much of your paycheck is sent to the IRS early.",
    diagramType: "w2-anatomy",
    regimeId: "range-mean-reversion",
    regimeLabel: "Model Cash Flow in Paycheck Tool",
    deepAnalysis: [
      "Since the IRS redesigned Form W-4 in 2020, old 'allowances' (0, 1, 2) no longer exist. Instead, Form W-4 uses five direct dollar steps: Step 1 (Filing Status), Step 2 (Multiple Jobs or Working Spouse), Step 3 (Child/Dependent Tax Credits), Step 4 (Other Income, Deductions above Standard Deduction, or Extra Withholding), and Step 5 (Signature).",
      "The #1 reason dual-income married couples get hit with an unexpected April tax bill is checking 'Married Filing Jointly' in Step 1 while skipping Step 2. When both spouses' employers withhold as if each earns the entire household's standard deduction, too little tax is withheld.",
    ],
    workedExample: {
      title: "Worked Example: Dual-Income Couple Fixing a $2,400 April Tax Bill",
      scenario:
        "Two spouses each earn $75,000 ($150,000 combined) and both select Married Filing Jointly without completing Step 2.",
      steps: [
        "Each payroll system assumes a full $31,500 married standard deduction—effectively double-counting the deduction.",
        "Checking the Step 2(c) 'Two Jobs' box on both W-4s splits the brackets cleanly in half across both paychecks.",
        "Alternatively, entering an exact dollar amount in Step 4(c) ($2,400 ÷ 26 paychecks = $92/check) eliminates the April surprise.",
      ],
      takeaway:
        "Use the IRS Tax Withholding Estimator every January or after any job change, marriage, or side-income jump.",
    },
    rules: [
      {
        heading: "1. Use Step 2(c) If Both Spouses Work Similar Pay",
        summary:
          "Checking the box in Step 2(c) on both W-4s prevents under-withholding on dual-income households.",
      },
      {
        heading: "2. Put 1099 Side-Hustle Tax in Step 4(c)",
        summary:
          "Adding extra W-2 withholding via Step 4(c) counts as paid evenly all year, avoiding quarterly 1040-ES penalties.",
      },
      {
        heading: "3. Aim for a Near-Zero April Balance",
        summary:
          "A $4,000 tax refund means you lent the IRS $333/month at 0% interest instead of earning 4.5% in T-Bills.",
      },
    ],
    pitfalls: [
      {
        mistake: "Checking 'Married Filing Jointly' when both spouses work and ignoring Step 2",
        fix: "Check Step 2(c) or use the IRS Multiple Jobs Worksheet.",
      },
      {
        mistake: "Forgetting to remove Step 3 child credits once a dependent turns 17",
        fix: "Review Step 3 before the year your child turns 17 (credit drops from $2,000 to $500).",
      },
      {
        mistake: "Claiming 'Exempt' on W-4 to get a bigger paycheck temporarily",
        fix: "Only claim Exempt if you had zero tax liability last year AND expect zero this year; penalties apply otherwise.",
      },
    ],
    tableTitle: "Form W-4 Five-Step Map (Primary Source: IRS.gov)",
    tableHeaders: ["W-4 Step", "Who Needs It", "What It Does"],
    tableRows: [
      ["Step 1 · Personal Info", "Everyone", "Sets filing status & standard deduction"],
      ["Step 2 · Multiple Jobs", "2+ jobs or working spouse", "Prevents bracket double-counting"],
      ["Step 3 · Dependents", "Parents / caregivers", "Reduces withholding by tax credits"],
      ["Step 4 · Adjustments", "1099 income / itemizers", "Adds extra tax (4c) or deductions (4b)"],
      ["Step 5 · Signature", "Everyone", "Makes W-4 valid with payroll"],
    ],
    faqs: [
      {
        q: "How often can I update my Form W-4?",
        a: "As often as you like—most US employers let you update W-4 withholding online in your HR portal at any time.",
      },
      {
        q: "Does a new W-4 affect my prior paychecks?",
        a: "No, changes apply prospectively to upcoming paychecks (usually within 1–2 pay cycles).",
      },
    ],
  },
  {
    slug: "how-to-read-w2-box-by-box",
    title: "How to Read Your W-2 Box by Box",
    subtitle: "Why Box 1 differs from Boxes 3 & 5, and what Box 12 codes D, W, and DD mean.",
    sourceTradition: "IRS.gov Form W-2 Instructions",
    readTime: "6 min · visual + worked math",
    axiom:
      "Box 1 shows what the IRS taxes for income; Boxes 3 and 5 show what the IRS taxes for Social Security and Medicare.",
    diagramType: "w2-anatomy",
    regimeId: "range-mean-reversion",
    regimeLabel: "Verify Numbers in Paycheck Tool",
    deepAnalysis: [
      "Every January, US employers issue Form W-2 summarizing your annual wages and taxes withheld. The single biggest source of confusion is why Box 1 (Federal taxable wages) is almost always lower than Box 3 (Social Security wages) and Box 5 (Medicare wages).",
      "Here is why: Traditional 401(k) contributions reduce Box 1 federal taxable income, but they are still subject to FICA payroll taxes—so they remain inside Boxes 3 and 5. Meanwhile, Section 125 deductions (employer health premiums and payroll HSA contributions) reduce all three boxes (1, 3, and 5).",
    ],
    workedExample: {
      title: "Worked Example: Reconciling an $80,000 Salary on Form W-2",
      scenario:
        "An employee earns $80,000 gross, contributes $4,800 to a Traditional 401(k), $2,000 to an HSA, and pays $2,400 for health insurance.",
      steps: [
        "Section 125 deductions ($2,000 HSA + $2,400 health = $4,400) come out of all wage boxes: Boxes 3 & 5 = $80,000 − $4,400 = $75,600.",
        "Traditional 401(k) ($4,800) comes out of Box 1 only: Box 1 = $75,600 − $4,800 = $70,800.",
        "Box 12 lists Code D ($4,800) and Code W ($2,000 + any employer HSA contribution) so the IRS verifies you stayed under annual limits.",
      ],
      takeaway:
        "If Box 1 equals your full gross salary even though you contributed to a Traditional 401(k), notify HR immediately before filing.",
    },
    rules: [
      {
        heading: "1. Verify Box 1 = Gross − 401(k) − HSA − Health",
        summary:
          "Compare your final December paystub YTD totals against Box 1 before submitting your return.",
      },
      {
        heading: "2. Check Box 12 Code W Before Contributing More to HSA",
        summary:
          "Code W includes BOTH your payroll HSA deposits and your employer's contribution toward the annual IRS cap.",
      },
      {
        heading: "3. Ignore Box 12 Code DD for Tax Calculation",
        summary:
          "Code DD reports the total cost of employer-sponsored health coverage—it is purely informational and not taxable.",
      },
    ],
    pitfalls: [
      {
        mistake: "Adding Box 12 Code D or DD as extra income on your tax return",
        fix: "Tax software uses Box 12 for limit checks and Form 8889 (HSA); never add it manually to wages.",
      },
      {
        mistake: "Over-contributing to 401(k) across two employers in one year",
        fix: "Sum Box 12 Code D across all W-2s; if above the annual limit, request a corrective distribution before April 15.",
      },
      {
        mistake: "Overlooking Box 2 + Box 17 withholding errors",
        fix: "Confirm federal (Box 2) and state (Box 17) withholding match your YTD paystub.",
      },
    ],
    tableTitle: "Essential W-2 Boxes & Codes Decoded",
    tableHeaders: ["W-2 Box / Code", "Official Meaning", "Tax Impact"],
    tableRows: [
      ["Box 1", "Federal taxable wages", "Reduced by 401(k), HSA, health"],
      ["Box 3 & 5", "Social Security & Medicare wages", "Reduced by HSA/health, NOT 401(k)"],
      ["Box 12 · Code D", "Traditional 401(k) deferrals", "Already excluded from Box 1"],
      ["Box 12 · Code W", "Total HSA contributions (you + employer)", "Counts toward annual IRS HSA cap"],
      ["Box 12 · Code DD", "Total health plan cost", "Informational only (non-taxable)"],
    ],
    faqs: [
      {
        q: "What if my W-2 has a wrong number or SSN?",
        a: "Ask your employer's payroll department for a corrected Form W-2c before filing—do not file with known errors.",
      },
      {
        q: "Why is Box 5 higher than Box 3 for high earners?",
        a: "Social Security (Box 3) stops at the annual wage cap, whereas Medicare (Box 5) applies to all covered wages with no cap.",
      },
    ],
  },
  {
    slug: "form-1099-nec-vs-1099-k",
    title: "Form 1099-NEC vs. 1099-K Without Overpaying Taxes",
    subtitle: "How freelance, gig, and payment-app forms work—and how to avoid double-reporting income.",
    sourceTradition: "IRS.gov Self-Employment & Payment Settlement Rules",
    readTime: "6 min · visual + worked math",
    axiom:
      "You only pay tax on net business profit—not gross 1099 receipts, and never twice if a client pays via Stripe or PayPal.",
    diagramType: "capital-ladder",
    regimeId: "range-mean-reversion",
    regimeLabel: "Explore Capital Management",
    deepAnalysis: [
      "Side-hustlers and 1099 contractors frequently receive Form 1099-NEC (for non-employee compensation of $600+ paid by a business client) and/or Form 1099-K (from third-party payment networks like PayPal, Stripe, Venmo, or Etsy). Because both forms report gross payments to the IRS, beginners often panic—or worse, report the exact same revenue twice.",
      "Every dollar of legitimate 1099 business income flows onto Schedule C, where you subtract ordinary and necessary business expenses (software, mileage, equipment, home office) before calculating income tax and 15.3% self-employment tax. Even more importantly, selling personal items at a loss (like a used $800 sofa sold for $400) on a 1099-K is not taxable profit.",
    ],
    workedExample: {
      title: "Worked Example: Avoiding Double-Counting $12,000 Paid via PayPal",
      scenario:
        "A freelance designer bills a client $12,000 via PayPal and has $2,000 in deductible software/hardware expenses.",
      steps: [
        "If PayPal issues a 1099-K for $12,000, the client is NOT supposed to also issue a 1099-NEC for that same $12,000—but mistakes happen.",
        "If both forms arrive, report total gross receipts once ($12,000) on Schedule C and keep invoices proving it was one revenue stream.",
        "Deduct $2,000 business expenses → Net Profit = $10,000. Self-employment tax applies to 92.35% of $10,000 ($9,235 × 15.3% = $1,413), plus half ($707) is deductible above the line.",
      ],
      takeaway:
        "Track every invoice and expense in a separate business checking account so 1099 forms are simple verification, not guesswork.",
    },
    rules: [
      {
        heading: "1. Never Report the Same Dollar on Both 1099-NEC and 1099-K",
        summary:
          "Request a corrected 1099-NEC ($0) from any client who paid you via credit card/PayPal and also issued a 1099-NEC.",
      },
      {
        heading: "2. Deduct Every Legitimate Business Expense on Schedule C",
        summary:
          "Each $1,000 of valid expenses saves both your marginal income tax rate AND ~14.1% effective self-employment tax.",
      },
      {
        heading: "3. Set Aside 25%–30% of Net Profit for Taxes",
        summary:
          "Transfer 25%–30% of every 1099 payment into a dedicated T-Bill or HYSA reserve for quarterly Form 1040-ES payments.",
      },
    ],
    pitfalls: [
      {
        mistake: "Paying income tax on personal items sold at a loss on a 1099-K",
        fix: "Report personal-item 1099-K amounts on Schedule 1 as zero-gain/loss per IRS instructions so you owe $0.",
      },
      {
        mistake: "Forgetting you still owe tax on freelance income even if under $600 (no 1099 issued)",
        fix: "All net self-employment earnings of $400+ must be reported regardless of whether a form arrived.",
      },
      {
        mistake: "Mixing personal Venmo reimbursements with business payments",
        fix: "Use a dedicated business account and label business transactions clearly.",
      },
    ],
    tableTitle: "1099-NEC vs. 1099-K Comparison (Primary Source: IRS.gov)",
    tableHeaders: ["Form", "Who Issues It", "What It Covers", "Where It Goes"],
    tableRows: [
      ["Form 1099-NEC", "Business client", "Direct check/ACH contractor pay ($600+)", "Schedule C"],
      ["Form 1099-K", "Payment app / marketplace", "Card & third-party network gross volume", "Schedule C (biz) or Sched 1 (personal)"],
      ["Form 1099-INT", "Bank / Brokerage", "Interest earned ($10+)", "Schedule B / Form 1040"],
    ],
    faqs: [
      {
        q: "Can I deduct the half of self-employment tax I pay?",
        a: "Yes—50% of your 15.3% self-employment tax is an automatic 'above-the-line' deduction on Schedule 1, even if you take the Standard Deduction.",
      },
      {
        q: "Do 1099 workers qualify for a retirement plan?",
        a: "Yes—a Solo 401(k) or SEP IRA lets 1099 earners shelter far more than a standard IRA.",
      },
    ],
  },
  {
    slug: "how-to-read-mortgage-loan-estimate",
    title: "How to Read a Mortgage Loan Estimate & Spot Junk Fees",
    subtitle: "Comparing Page 2 Box A lender fees vs. third-party costs before locking a mortgage.",
    sourceTradition: "CFPB.gov Truth in Lending / RESPA Integrated Disclosure",
    readTime: "6 min · visual + worked math",
    axiom:
      "When comparing two mortgage offers, ignore escrow prepaids—compare Interest Rate, APR, and Box A Origination Charges.",
    diagramType: "loan-estimate-junk-fees",
    regimeId: "rate-tightening-2022",
    regimeLabel: "Explore Interest-Rate Regime",
    deepAnalysis: [
      "Within 3 business days of applying for a US mortgage, federal law (CFPB) requires lenders to send a standardized 3-page Loan Estimate (LE). Because every lender uses the exact same layout, you can compare offers side-by-side in minutes—if you know which boxes the lender actually controls.",
      "Most first-time buyers get distracted by total 'Estimated Cash to Close,' which includes property taxes and homeowners insurance (Boxes F and G) that are identical no matter which lender you pick. The real battleground is Page 2, Section A (Origination Charges): application fees, underwriting fees, processing fees, and discount points.",
    ],
    workedExample: {
      title: "Worked Example: Spotting $3,400 in Hidden Box A Lender Fees",
      scenario:
        "Two lenders both quote a 6.50% rate on a $400,000 30-year fixed mortgage.",
      steps: [
        "Lender 1 shows $1,100 in Box A (flat underwriting fee, 0 points) and estimates $11,200 Cash to Close.",
        "Lender 2 shows $4,500 in Box A ($1,500 origination + $3,000 '0.75% discount points' tucked in) while under-estimating property taxes in Box G to make Cash to Close look like $10,800.",
        "Comparing Box A directly exposes that Lender 2 is actually $3,400 more expensive for the exact same 6.50% rate.",
      ],
      takeaway:
        "Always get Loan Estimates from 3 lenders on the same day and compare Box A + Interest Rate line-by-line.",
    },
    rules: [
      {
        heading: "1. Audit Page 2 Box A First",
        summary:
          "Ask lenders to explain or waive any 'processing', 'admin', or 'origination' fee above $1,000–$1,500.",
      },
      {
        heading: "2. Check 'Rate Locked' at Top Right of Page 1",
        summary:
          "An unlocked Loan Estimate means the quoted interest rate can rise before closing.",
      },
      {
        heading: "3. Shop Box C Services Yourself",
        summary:
          "You have the legal right to choose your own title & settlement company from Box C.",
      },
    ],
    pitfalls: [
      {
        mistake: "Comparing only 'Cash to Close' between two lenders",
        fix: "Lenders can lowball tax/insurance escrow estimates in Boxes F/G; compare Box A + Box B + Interest Rate.",
      },
      {
        mistake: "Paying 'discount points' without calculating break-even months",
        fix: "Divide point cost by monthly payment savings; if you refinance or sell before break-even, points lose money.",
      },
      {
        mistake: "Applying with only one bank or your realtor's default lender",
        fix: "Shopping 3+ lenders within a 14–45 day window counts as a single FICO inquiry.",
      },
    ],
    tableTitle: "Loan Estimate Fee Tolerance Rules (CFPB.gov)",
    tableHeaders: ["LE Section", "Who Controls It", "Legal Tolerance Limit"],
    tableRows: [
      ["Box A · Origination Charges", "The Lender", "0% increase allowed (Zero Tolerance)"],
      ["Box B · Services You Cannot Shop", "Lender-selected (Appraisal/Credit)", "0% increase allowed"],
      ["Box C · Services You Can Shop", "Title / Settlement", "10% cumulative cap if using lender list"],
      ["Boxes F & G · Prepaids & Escrow", "County taxes & your insurer", "No cap (true actual cost at closing)"],
    ],
    faqs: [
      {
        q: "Does requesting a Loan Estimate lock me into that lender?",
        a: "No—you are not committed to a lender until you sign closing documents.",
      },
      {
        q: "What is the 'In 5 Years' comparison on Page 3?",
        a: "It shows total principal, interest, mortgage insurance, and loan costs paid over 5 years—an ideal apples-to-apples metric.",
      },
    ],
  },
  {
    slug: "how-to-read-closing-disclosure",
    title: "How to Read a Mortgage Closing Disclosure (3-Day Audit)",
    subtitle: "Checking final numbers against your Loan Estimate at least 3 business days before signing.",
    sourceTradition: "CFPB.gov TRID 3-Day Closing Rule",
    readTime: "6 min · visual + worked math",
    axiom:
      "The 3-business-day Closing Disclosure window exists so you can catch unauthorized fee increases before you sit at the closing table.",
    diagramType: "loan-estimate-junk-fees",
    regimeId: "rate-tightening-2022",
    regimeLabel: "Explore Rate & Macro Dynamics",
    deepAnalysis: [
      "Under federal law, your lender must deliver your final 5-page Closing Disclosure (CD) at least 3 business days before you close on a home. Because the CD mirrors the exact layout of your earlier Loan Estimate (LE), putting Page 2 of both documents side-by-side catches errors immediately.",
      "Zero-tolerance lender fees in Box A and Box B cannot legally increase from your Loan Estimate unless a valid 'Changed Circumstance' occurred (such as switching loan programs or changing your down payment). If an unauthorized fee crept up, demand a lender cure credit before signing.",
    ],
    workedExample: {
      title: "Worked Example: Catching a $1,250 Tolerance Violation Before Closing",
      scenario:
        "Your locked Loan Estimate showed $1,200 in Box A Origination Charges, but your Closing Disclosure arrives showing $2,450.",
      steps: [
        "Compare LE Box A ($1,200) vs. CD Box A ($2,450) → +$1,250 unexplained increase.",
        "Because Box A is a Zero-Tolerance category under CFPB rules, email your loan officer immediately citing the LE.",
        "The lender issues a $1,250 'Lender Cure Credit' in Section J on Page 2—saving you $1,250 in cash at closing.",
      ],
      takeaway:
        "Never wait until the closing table to open your Closing Disclosure—audit it the hour it arrives.",
    },
    rules: [
      {
        heading: "1. Verify Loan Amount, Interest Rate & Monthly P&I on Page 1",
        summary:
          "Confirm there is no unexpected prepayment penalty or balloon payment checked on Page 1.",
      },
      {
        heading: "2. Audit Calculating Cash to Close (Page 3)",
        summary:
          "Confirm your earnest money deposit and any seller credits appear accurately as subtractions.",
      },
      {
        heading: "3. Verify Wire Instructions by Phone Only",
        summary:
          "Real estate wire fraud targets closing week; always call your title company at a known trusted number before wiring funds.",
      },
    ],
    pitfalls: [
      {
        mistake: "Assuming your earnest money deposit is automatically credited without checking Page 3",
        fix: "Verify Section L ('Paid Already by or on Behalf of Borrower') lists your exact deposit.",
      },
      {
        mistake: "Wiring closing cash based on an emailed PDF without voice verification",
        fix: "Confirm routing/account numbers verbally with your settlement agent.",
      },
      {
        mistake: "Ignoring prorated property tax credits from the seller",
        fix: "Check Page 3 Adjustments for Seller/Buyer tax proration.",
      },
    ],
    tableTitle: "Closing Disclosure 5-Page Checklist",
    tableHeaders: ["Page", "Section", "What to Verify"],
    tableRows: [
      ["Page 1", "Loan Terms & Projected Payments", "Exact rate, P&I, and escrow estimate"],
      ["Page 2", "Closing Cost Details", "Box A/B match LE; no surprise junk fees"],
      ["Page 3", "Calculating Cash to Close", "Earnest money & seller credits applied"],
      ["Page 4", "Loan Disclosures", "Escrow waiver & assumption terms"],
      ["Page 5", "Total of Payments & Contact Info", "APR and 5-year / 30-year total cost"],
    ],
    faqs: [
      {
        q: "What triggers a fresh 3-day waiting period on a Closing Disclosure?",
        a: "Only three changes restart the 3-day clock: APR increasing by >0.125%, switching loan product (e.g., fixed to ARM), or adding a prepayment penalty.",
      },
      {
        q: "Can I ask questions or fix errors during the 3 days?",
        a: "Yes—send corrections in writing to your loan officer and settlement agent immediately.",
      },
    ],
  },
  {
    slug: "how-to-read-401k-fee-disclosure",
    title: "How to Read a 401(k) Plan Fee Disclosure (408(b)(2) / 404a-5)",
    subtitle: "Spotting hidden expense ratios and plan-admin drag inside your workplace retirement plan.",
    sourceTradition: "DOL.gov ERISA 404(a)(5) & 408(b)(2) Rules",
    readTime: "6 min · visual + worked math",
    axiom:
      "Inside a 401(k), a 1.00% expense ratio can quietly erase over $250,000 of your retirement—even when you get a free employer match.",
    diagramType: "index-fee-drag",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Test Fee-Drag Math in Tools",
    deepAnalysis: [
      "Every US workplace 401(k) plan is required by the Department of Labor (ERISA Rule 404a-5) to send participants an annual fee disclosure chart listing every fund's Expense Ratio (shown both as a percentage and as 'dollars per $1,000 invested') alongside any quarterly recordkeeping or advisory fees.",
      "Many small- and mid-sized company 401(k) plans include both ultra-cheap institutional index funds (0.02%–0.05%) and expensive actively managed or target-date funds (0.75%–1.35%) on the exact same menu. Reading the fee table once lets you build a 0.04% 3-fund equivalent inside your existing 401(k).",
    ],
    workedExample: {
      title: "Worked Example: Replacing a 1.15% Target-Date Fund With a 0.04% Index Mix",
      scenario:
        "You contribute $1,000/month (including employer match) for 30 years inside your 401(k) at an 8.5% gross market return.",
      steps: [
        "Option A (1.15% plan fund → 7.35% net): Ending balance = $1,252,410.",
        "Option B (0.04% S&P 500 + Bond index mix → 8.46% net): Ending balance = $1,551,890.",
        "Switching funds on your existing 401(k) menu takes 5 minutes and adds +$299,480 to your retirement.",
      ],
      takeaway:
        "Always contribute enough to get the employer match—then pick the lowest-cost index funds on your 401(k) menu.",
    },
    rules: [
      {
        heading: "1. Sort Your 401(k) Menu by Expense Ratio First",
        summary:
          "Look for 'Index', 'Institutional', or 'S&P 500' options under 0.10% ($1.00 per $1,000).",
      },
      {
        heading: "2. Check for Optional 'Managed Account' Auto-Enrollment Fees",
        summary:
          "Some plans automatically enroll you in a 0.45%–0.65% managed service—opt out if you build your own 3-fund mix.",
      },
      {
        heading: "3. Compare Old 401(k) Fees Before Rolling Over",
        summary:
          "If your former employer's 401(k) has high admin fees, rolling to a low-cost IRA eliminates them.",
      },
    ],
    pitfalls: [
      {
        mistake: "Skipping your 401(k) completely because the plan has high fees",
        fix: "A 100% employer match still beats high fees; contribute up to the match, then fund a low-cost Roth IRA.",
      },
      {
        mistake: "Assuming 'Target-Date' always means low-cost",
        fix: "Check whether your plan's target-date series uses index funds (0.08%–0.15%) or active funds (0.70%+).",
      },
      {
        mistake: "Ignoring quarterly flat dollar recordkeeping fees",
        fix: "Read Section 1 ('General Plan Information') of your 404a-5 notice.",
      },
    ],
    tableTitle: "401(k) Fee Benchmarks (Per $100,000 Balance)",
    tableHeaders: ["Fund Tier", "Expense Ratio", "Annual Fee on $100k", "Verdict"],
    tableRows: [
      ["Institutional Index", "0.02% – 0.06%", "$20 – $60 / yr", "Best in class"],
      ["Index Target-Date", "0.08% – 0.18%", "$80 – $180 / yr", "Strong all-in-one"],
      ["Active / Retail Fund", "0.75% – 1.40%", "$750 – $1,400 / yr", "Avoid if index exists"],
    ],
    faqs: [
      {
        q: "Where do I find my 401(k) fee disclosure?",
        a: "Log in to your 401(k) provider (Fidelity, Vanguard, Empower, Principal) under 'Statements & Documents' → 'Annual Fee Disclosure (404a-5)'.",
      },
      {
        q: "Do I pay taxes if I switch funds inside my 401(k)?",
        a: "No—rebalancing or switching to lower-cost funds inside a 401(k) or IRA is 100% tax-free.",
      },
    ],
  },
  {
    slug: "how-to-read-medical-eob",
    title: "How to Read a Medical Explanation of Benefits (EOB)",
    subtitle: "Spotting duplicate charges, out-of-network coding mistakes, and never paying before the EOB arrives.",
    sourceTradition: "CMS.gov & Healthcare Billing Audit Standards",
    readTime: "5 min · visual + worked math",
    axiom:
      "An Explanation of Benefits (EOB) is not a bill—it is your insurer's audit sheet showing the maximum legal amount you can owe.",
    diagramType: "capital-ladder",
    regimeId: "range-mean-reversion",
    regimeLabel: "Protect Emergency Cash Buffer",
    deepAnalysis: [
      "Every time you visit a US doctor or hospital using health insurance, your insurer generates an Explanation of Benefits (EOB). Many patients mistakenly pay a provider's initial invoice before the insurer finishes processing the claim—often overpaying by hundreds or thousands of dollars.",
      "An EOB shows four critical columns: Billed Amount (the provider's sticker price), Allowed/Contracted Amount (the negotiated in-network rate), Plan Paid (what insurance paid), and Patient Responsibility (deductible + copay + coinsurance). Never pay a provider invoice that exceeds the 'Patient Responsibility' line on your final EOB.",
    ],
    workedExample: {
      title: "Worked Example: Auditing a $2,800 Outpatient Lab EOB",
      scenario:
        "A clinic bills $2,800 for an outpatient procedure. Your plan has a $1,000 deductible and 20% coinsurance thereafter.",
      steps: [
        "In-network Allowed Amount = $1,400 ($1,400 'Provider Discount / Write-off' disappears legally).",
        "You pay the $1,000 deductible + 20% of the remaining $400 ($80) = $1,080 Patient Responsibility.",
        "If the clinic sends a bill for $1,400 or $2,800, show them the EOB—under in-network contracts, balance-billing above $1,080 is prohibited.",
      ],
      takeaway:
        "Always request an itemized bill with CPT codes and match every line against your insurer's EOB before paying.",
    },
    rules: [
      {
        heading: "1. Wait for the Final EOB Before Paying Any Medical Bill",
        summary:
          "Provider invoices often arrive before insurance adjustments finish; wait until the EOB shows 'Processed'.",
      },
      {
        heading: "2. Request an Itemized Bill for Charges Over $300",
        summary:
          "Ask for CPT/HCPCS procedure codes—duplicate line items and unbundled charges are common.",
      },
      {
        heading: "3. Save Every Final EOB & Receipt for HSA Reimbursement",
        summary:
          "If you have an HSA, store EOB PDFs digitally so you can reimburse yourself tax-free years later.",
      },
    ],
    pitfalls: [
      {
        mistake: "Putting a disputed medical bill on a 24% APR credit card",
        fix: "Ask the hospital billing office for a 0% interest payment plan or financial assistance review while disputing.",
      },
      {
        mistake: "Paying an 'Out-of-Network' surprise bill at an in-network hospital",
        fix: "Cite the federal No Surprises Act (CMS.gov), which protects patients from surprise emergency and ancillary out-of-network bills.",
      },
      {
        mistake: "Ignoring preventive care coding errors",
        fix: "Annual preventive visits billed with a diagnostic code instead of preventive code lose 100% ACA coverage—ask the clinic to review coding.",
      },
    ],
    tableTitle: "EOB Column-by-Column Decoder",
    tableHeaders: ["EOB Column", "What It Means", "Who Pays It"],
    tableRows: [
      ["Amount Billed", "Hospital/clinic sticker price", "Nobody (if in-network)"],
      ["Plan Discount / Write-Off", "Negotiated network reduction", "Written off by provider"],
      ["Allowed Amount", "Contracted true price", "Split between Plan & You"],
      ["Patient Responsibility", "Deductible + Copay + Coinsurance", "Your maximum legal bill"],
    ],
    faqs: [
      {
        q: "Can a medical bill go to collections while I'm appealing an EOB?",
        a: "Notify the provider in writing that the claim is under formal insurance appeal and request a billing hold.",
      },
      {
        q: "What if I don't recognize a procedure on my EOB?",
        a: "Call both the provider's billing department and your insurer immediately—coding errors or fraudulent claims must be corrected.",
      },
    ],
  },
  {
    slug: "credit-card-minimum-payment-warning",
    title: "How to Read a Credit Card 'Minimum Payment Warning' Box",
    subtitle: "Why paying the minimum traps $8,000 of debt for 20+ years—and how one extra payment breaks it.",
    sourceTradition: "CFPB.gov CARD Act Disclosure Rules",
    readTime: "5 min · visual + worked math",
    axiom:
      "At 24% APR, minimum payments are engineered to maximize interest revenue—not to get you out of debt.",
    diagramType: "drawdown",
    regimeId: "bear-capitulation-2008",
    regimeLabel: "Compare Debt vs. Investing Math",
    deepAnalysis: [
      "Thanks to the federal Credit CARD Act, every US credit card statement must include a 'Minimum Payment Warning' box showing two numbers side-by-side: (1) how many years and total dollars it takes if you pay only the minimum, and (2) the fixed monthly payment required to pay off the balance in 36 months.",
      "Because credit card interest compounds daily (Average Daily Balance × APR ÷ 365) and minimum payments shrink as your balance falls, a $6,000 balance at 24.99% APR can take 18–22 years to pay off via minimums—costing more than double the original purchases in pure interest.",
    ],
    workedExample: {
      title: "Worked Example: $6,000 Balance at 24.99% APR",
      scenario:
        "You carry $6,000 on a US credit card at 24.99% APR with a minimum payment of interest + 1% of principal (~$185 initially, shrinking each month).",
      steps: [
        "Paying only the minimum takes ~21 years and costs ~$8,900+ in total interest ($14,900+ total paid).",
        "Switching to the 36-month payment shown in your statement's Warning Box (~$238/month) clears the debt in 3 years with ~$2,580 interest—saving over $6,300 and 18 years.",
        "Every extra $100/month directed to the highest-APR card earns a guaranteed, tax-free 24.99% return.",
      ],
      takeaway:
        "Always check the 36-month column in your statement's Minimum Payment Warning box and pay at least that amount.",
    },
    rules: [
      {
        heading: "1. Never Pay Just the Minimum—Fix Your Payment Above It",
        summary:
          "Even if the statement minimum drops next month, keep paying the same fixed dollar amount.",
      },
      {
        heading: "2. Pay Prior to Statement Closing Date to Lower FICO Utilization",
        summary:
          "Paying down balances 3 days before the statement closes lowers the reported balance to credit bureaus.",
      },
      {
        heading: "3. Stop New Charges on Any Card Carrying a Balance",
        summary:
          "Once you carry a balance, you lose your grace period—new purchases accrue 24%+ interest from Day 1.",
      },
    ],
    pitfalls: [
      {
        mistake: "Thinking a 0% APR retail financing offer is 'free' if you miss the payoff deadline",
        fix: "Watch for 'Deferred Interest' clauses—leaving $1 unpaid at promo end can trigger retroactive 29% interest on the original purchase.",
      },
      {
        mistake: "Investing in stocks at 8% while paying 24% APR credit card interest",
        fix: "Use our Pay Debt vs. Invest Calculator—paying 24% debt is an unbeatable guaranteed return.",
      },
      {
        mistake: "Closing your oldest paid-off card immediately",
        fix: "Keep zero-fee old cards open with a tiny recurring bill on autopay to preserve credit history length.",
      },
    ],
    tableTitle: "Statement Warning Box Breakdown ($6,000 @ 24.99% APR)",
    tableHeaders: ["Strategy", "Time to Pay Off", "Total Interest Paid"],
    tableRows: [
      ["Minimum Payment Only", "~21 years", "~$8,900+"],
      ["36-Month Warning Box Payment ($238/mo)", "3.0 years", "~$2,580"],
      ["Aggressive ($400/mo)", "1.5 years", "~$1,240"],
    ],
    faqs: [
      {
        q: "How is credit card interest calculated daily?",
        a: "Your APR is divided by 365 to get a Daily Periodic Rate, multiplied by your Average Daily Balance each day of the billing cycle.",
      },
      {
        q: "Does paying my statement balance in full every month cost $0 interest?",
        a: "Yes—paying the full Statement Balance by the due date preserves your grace period and costs zero interest.",
      },
    ],
  },
  {
    slug: "how-to-read-brokerage-1099-b",
    title: "How to Read a Brokerage Form 1099-B (Wash Sales & Cost Basis)",
    subtitle: "Decoding Short-Term vs. Long-Term boxes, Covered Shares, and Box 1g Wash-Sale disallowances.",
    sourceTradition: "IRS.gov Form 1099-B & Form 8949 Instructions",
    readTime: "6 min · visual + worked math",
    axiom:
      "A wash sale in Box 1g does not destroy your tax loss permanently—it defers it by adding the loss to your replacement shares' cost basis.",
    diagramType: "tax-form-1099b",
    regimeId: "momentum-breakout-2023",
    regimeLabel: "Practice Disciplined Trading Entries",
    deepAnalysis: [
      "Every February, US brokerages issue Form 1099-B (often inside a Consolidated 1099) detailing every stock, ETF, or option sale in a taxable account during the prior year. The IRS receives an exact copy, grouping sales into Short-Term (held ≤ 1 year, taxed at ordinary income rates) and Long-Term (held > 1 year, taxed at lower 0%/15%/20% rates).",
      "Two columns cause the most tax headaches: Cost Basis (Box 1e) and Wash Sale Loss Disallowed (Box 1g). If you sell a stock at a loss and buy a substantially identical security within 30 days before or after the sale (a 61-day window), Box 1g flags the disallowed loss so you cannot deduct it that tax year—until you close the replacement position without re-triggering a wash sale.",
    ],
    workedExample: {
      title: "Worked Example: Form 1099-B With a $2,000 Wash Sale (Box 1g)",
      scenario:
        "You buy 100 shares of XYZ for $11,000, sell them Dec 10 for $9,000 (-$2,000 loss), then buy back 100 shares Dec 20 for $9,200.",
      steps: [
        "Form 1099-B reports: Box 1d Proceeds = $9,000, Box 1e Cost Basis = $11,000, Box 1g Wash Sale Disallowed = $2,000.",
        "You cannot deduct the -$2,000 loss on this year's return; net reportable loss = $0.",
        "Instead, the disallowed $2,000 is added to your Dec 20 shares' basis ($9,200 + $2,000 = $11,200). When you later sell those shares and wait 31+ days, you get the full tax benefit.",
      ],
      takeaway:
        "Wait 31 days before repurchasing a losing stock—or swap into a different non-identical index ETF immediately during tax-loss harvesting.",
    },
    rules: [
      {
        heading: "1. Hold Winning Positions > 366 Days When Practical",
        summary:
          "Crossing the 1-year mark drops federal tax from ordinary income rates (up to 37%) to 0%/15%/20% long-term rates.",
      },
      {
        heading: "2. Never Repurchase in an IRA Within 30 Days of a Taxable Loss",
        summary:
          "Buying the same stock in your Roth/Traditional IRA within 30 days of selling at a loss in taxable permanently destroys the basis adjustment.",
      },
      {
        heading: "3. Verify Cost Basis on Old 'Noncovered' Shares or RSUs",
        summary:
          "If Box 1e is blank on employer RSUs/ESPP shares, enter your true W-2 vest basis on Form 8949 so you don't get taxed twice.",
      },
    ],
    pitfalls: [
      {
        mistake: "Forgetting to report RSU cost basis when Box 1e shows $0 or 'Noncovered'",
        fix: "Check your broker's 'Supplemental Stock Plan' PDF for the adjusted cost basis already taxed on your W-2.",
      },
      {
        mistake: "Triggering wash sales via automatic dividend reinvestment (DRIP)",
        fix: "Turn off DRIP on a position 31 days before harvesting a tax loss.",
      },
      {
        mistake: "Filing taxes before receiving corrected 1099-Bs in late February/March",
        fix: "Wait until mid-March if you hold REITs, ETFs, or mutual funds that frequently issue revised 1099s.",
      },
    ],
    tableTitle: "Form 1099-B Key Boxes (Primary Source: IRS.gov)",
    tableHeaders: ["Box", "Field", "What to Check"],
    tableRows: [
      ["Box 1b / 1c", "Date Acquired & Sold", "Confirms Short-Term (≤1 yr) vs. Long-Term (>1 yr)"],
      ["Box 1d", "Proceeds", "Total sale cash received"],
      ["Box 1e", "Cost or Other Basis", "Original purchase cost (verify on RSUs)"],
      ["Box 1g", "Wash Sale Loss Disallowed", "Loss deferred into replacement basis"],
      ["Box 5", "Noncovered Security", "Means basis may NOT be reported to IRS"],
    ],
    faqs: [
      {
        q: "How much net capital loss can I deduct against ordinary income per year?",
        a: "Up to $3,000 per year ($1,500 if Married Filing Separately), with unlimited remaining losses carried forward indefinitely.",
      },
      {
        q: "Does selling SPY at a loss and buying VOO trigger a wash sale?",
        a: "They track the same S&P 500 index, so conservative tax advisors treat them as potentially identical; swapping SPY for a Total Market (VTI) or Russell 1000 ETF is safer.",
      },
    ],
  },
  {
    slug: "marginal-vs-effective-tax-rate",
    title: "Marginal vs. Effective Tax Rate: Why a Raise Never Loses Money",
    subtitle: "How US progressive tax brackets actually slice your income—debunking the biggest paycheck myth.",
    sourceTradition: "IRS.gov Federal Tax Rate Schedules",
    readTime: "6 min · visual + worked math",
    axiom:
      "Moving into a higher tax bracket only raises the tax rate on the new dollars above that threshold—never on the dollars below it.",
    diagramType: "capital-ladder",
    regimeId: "range-mean-reversion",
    regimeLabel: "Model Brackets in Tax Visualizer",
    deepAnalysis: [
      "One of the most expensive misconceptions in American personal finance is refusing overtime or fearing a raise because 'it will bump me into a higher tax bracket and I'll take home less.' Under the US progressive tax system, income is poured sequentially into buckets: the first dollars after your standard deduction are taxed at 10%, the next slice at 12%, the next at 22%, and so on.",
      "Your Marginal Tax Rate is the rate on your very last dollar of taxable income (which matters when calculating how much a Traditional 401(k) contribution saves you). Your Effective Tax Rate is total federal tax divided by total gross income—almost always far lower than your marginal bracket.",
    ],
    workedExample: {
      title: "Worked Example: Single Filer Earning $68,000 vs. $72,000 (+$4,000 Raise)",
      scenario:
        "A single filer gets a $4,000 raise, pushing gross income from $68,000 to $72,000 (after $15,750 standard deduction: $52,250 → $56,250 taxable).",
      steps: [
        "At $52,250 taxable: $11,925 × 10% ($1,193) + $36,550 × 12% ($4,386) + $3,775 × 22% ($831) = $6,410 total federal tax (9.4% effective).",
        "The $4,000 raise sits entirely in the 22% marginal slice: $4,000 × 22% = $880 extra federal tax.",
        "Net take-home gain after federal + 7.65% FICA ($306) = +$2,814 more cash in your pocket—a raise always leaves you ahead.",
      ],
      takeaway:
        "Never turn down a raise; use pre-tax 401(k) or HSA contributions to shelter dollars sitting in your top 22%+ marginal slice.",
    },
    rules: [
      {
        heading: "1. Use Marginal Rate for Pre-Tax 401(k)/HSA Decisions",
        summary:
          "Every dollar contributed to a Traditional 401(k) saves tax at your highest marginal rate (e.g., 22% or 24%).",
      },
      {
        heading: "2. Use Effective Rate for Monthly Budgeting",
        summary:
          "Budgeting off your effective rate prevents over-withholding or under-estimating real cash flow.",
      },
      {
        heading: "3. Remember the Standard Deduction First",
        summary:
          "The first $15,750 (Single) or $31,500 (Married Jointly) of income is taxed at 0% federal income tax.",
      },
    ],
    pitfalls: [
      {
        mistake: "Confusing marginal tax rate with effective tax rate on total pay",
        fix: "Run your exact salary through our Tax Bracket Visualizer on /tools.",
      },
      {
        mistake: "Forgetting that benefit cliffs (like ACA subsidies or student loan IDR) can create hidden marginal spikes",
        fix: "Check AGI thresholds before realizing large capital gains or Roth conversions.",
      },
      {
        mistake: "Assuming bonus withholding (22% flat) equals your actual tax rate",
        fix: "Excess withholding on bonuses is refunded when you file Form 1040.",
      },
    ],
    tableTitle: "Marginal vs. Effective Rate Example ($95,000 Single, $6,000 401k)",
    tableHeaders: ["Metric", "Value", "Meaning"],
    tableRows: [
      ["Gross Income", "$95,000", "Total annual salary"],
      ["Taxable Income (after 401k + Std Ded)", "$73,250", "Amount subject to brackets"],
      ["Top Marginal Bracket", "22%", "Rate on next $1 earned"],
      ["Effective Federal Rate", "~11.6%", "Total federal tax ÷ $95,000"],
    ],
    faqs: [
      {
        q: "Does a Roth 401(k) lower my marginal tax bracket today?",
        a: "No—Roth contributions are post-tax. Only Traditional 401(k), Traditional IRA (if deductible), and HSA contributions lower AGI today.",
      },
      {
        q: "Where can I check official annual bracket thresholds?",
        a: "IRS.gov publishes Revenue Procedures every fall with the upcoming year's inflation-adjusted brackets.",
      },
    ],
  },
  {
    slug: "how-capital-gains-tax-works",
    title: "How US Capital Gains Tax Works (0%, 15%, 20% + NIIT)",
    subtitle: "Why holding investments past 366 days can legally drop your federal tax rate to 0% or 15%.",
    sourceTradition: "IRS.gov Topic No. 409 · Capital Gains & Losses",
    readTime: "6 min · visual + worked math",
    axiom:
      "Time is not just a compounding tool—crossing the 1-year holding mark cuts your federal tax bill roughly in half.",
    diagramType: "index-fee-drag",
    regimeId: "momentum-breakout-2023",
    regimeLabel: "Practice Holding Winning Trends",
    deepAnalysis: [
      "When you sell a stock, ETF, or real estate asset for more than your cost basis in a taxable brokerage account, the IRS classifies the profit by holding period. Short-Term Capital Gains (held 1 year or less) are taxed at your ordinary income bracket (10%–37%). Long-Term Capital Gains (held more than 1 year) qualify for preferential federal rates of 0%, 15%, or 20%.",
      "High earners above $200,000 (Single) or $250,000 (Married Filing Jointly) also face the 3.8% Net Investment Income Tax (NIIT) on investment profits, bringing the top federal long-term rate to 23.8%—still far below the 37%+3.8% short-term rate.",
    ],
    workedExample: {
      title: "Worked Example: Selling a $20,000 Stock Gain at Day 350 vs. Day 367",
      scenario:
        "A single filer in the 24% ordinary income bracket ($95,000 total income) has a $20,000 unrealized gain on an ETF.",
      steps: [
        "Selling at Day 350 (Short-Term): Taxed at 24% ordinary rate = $4,800 federal tax owed.",
        "Waiting 17 days to Day 367 (Long-Term): Taxed at 15% long-term rate = $3,000 federal tax owed.",
        "Patience for 17 days legally saves $1,800 in federal tax on the exact same trade.",
      ],
      takeaway:
        "Before trimming a winning position in a taxable account, check the acquisition date on your tax-lot screen.",
    },
    rules: [
      {
        heading: "1. Check Tax Lots Before Selling Partial Shares",
        summary:
          "Use 'Specific Identification' at your brokerage to sell long-term or highest-basis lots first.",
      },
      {
        heading: "2. Know the 0% Long-Term Bracket",
        summary:
          "Lower-income years (sabbaticals, early retirement) allow realizing tens of thousands in gains at 0% federal tax.",
      },
      {
        heading: "3. Offset Gains With Realized Losses",
        summary:
          "Short-term losses offset short-term gains first, then long-term gains, then up to $3,000 of ordinary income.",
      },
    ],
    pitfalls: [
      {
        mistake: "Selling a 11.5-month winner 2 weeks before its 1-year anniversary",
        fix: "Verify 'Acquired Date' + 1 year + 1 day before placing a sell order.",
      },
      {
        mistake: "Assuming Roth IRA or 401(k) trades trigger capital gains tax",
        fix: "Trades inside IRAs and 401(k)s generate zero annual capital gains tax.",
      },
      {
        mistake: "Ignoring state capital gains taxes",
        fix: "Most states tax capital gains as ordinary income (0% in FL/TX/WA* — check your state rules).",
      },
    ],
    tableTitle: "Short-Term vs. Long-Term Capital Gains Tax",
    tableHeaders: ["Holding Period", "Federal Tax Rates", "3.8% NIIT Applies Above"],
    tableRows: [
      ["≤ 1 Year (Short-Term)", "10% – 37% (Ordinary)", "$200k Single / $250k Married"],
      ["> 1 Year (Long-Term)", "0%, 15%, or 20%", "$200k Single / $250k Married"],
    ],
    faqs: [
      {
        q: "Do unrealized gains get taxed if I don't sell?",
        a: "No—you only owe capital gains tax when you sell (realize) a position, though dividends and mutual fund distributions are taxed in the year paid.",
      },
      {
        q: "What happens to capital gains on inherited stocks?",
        a: "Under current US law, inherited assets generally receive a 'step-up' in cost basis to fair market value at the date of death.",
      },
    ],
  },
  {
    slug: "irs-30-day-wash-sale-rule",
    title: "The IRS 30-Day Wash-Sale Rule: Exact Scenarios Explained",
    subtitle: "How the 61-day window works across taxable accounts, spouses, and IRAs.",
    sourceTradition: "IRS.gov Publication 550 · Wash Sales",
    readTime: "6 min · visual + worked math",
    axiom:
      "The wash-sale window is 61 days total: 30 days before the loss sale, the sale day itself, and 30 days after.",
    diagramType: "tax-form-1099b",
    regimeId: "bear-capitulation-2008",
    regimeLabel: "Explore Bear-Market Tax Decisions",
    deepAnalysis: [
      "Tax-loss harvesting lets investors sell losing positions to offset realized gains or up to $3,000 of ordinary income. To prevent investors from selling a stock on December 31 for the tax write-off and buying it right back on January 2, IRS Publication 550 enforces the Wash-Sale Rule.",
      "A wash sale occurs if you sell a security at a loss and, within 30 days before or after that sale, buy a 'substantially identical' security (or acquire a call option/contract to buy it). While a wash sale inside a taxable account merely defers the loss into your new cost basis, triggering a wash sale by buying the replacement shares inside your IRA or Roth IRA permanently destroys the tax deduction.",
    ],
    workedExample: {
      title: "Worked Example: How Automatic DRIP Accidentally Triggers a Wash Sale",
      scenario:
        "You sell 200 shares of an ETF at a $1,500 loss on Dec 15, forgetting that a $120 quarterly dividend automatically reinvested (DRIP) on Dec 22.",
      steps: [
        "Dec 22 is within 30 days after Dec 15—the $120 DRIP purchase (say, 2 shares) counts as a replacement purchase.",
        "Only the portion of the loss tied to those 2 replacement shares ($15) is disallowed and added to their basis; the other 198 shares remain deductible.",
        "Turning off DRIP 31 days before harvesting losses avoids messy Form 1099-B Box 1g adjustments completely.",
      ],
      takeaway:
        "Wait 31+ calendar days before rebuying, or swap into a non-identical index (e.g., S&P 500 → Total US Market) to stay invested immediately.",
    },
    rules: [
      {
        heading: "1. Count 31 Calendar Days (Not 30, Not Business Days)",
        summary:
          "Wait until Day 31 after your loss sale before repurchasing the same ticker.",
      },
      {
        heading: "2. Pause DRIP & Recurring Buys in All Accounts",
        summary:
          "Check both your taxable account AND your spouse's / IRA accounts for auto-buys of the same ticker.",
      },
      {
        heading: "3. Swap Into a Different Index During the 30 Days",
        summary:
          "Switching from an S&P 500 ETF to a Total Stock Market ETF keeps market exposure without waiting in cash.",
      },
    ],
    pitfalls: [
      {
        mistake: "Selling a stock at a loss in taxable and buying it back in a Roth IRA 5 days later",
        fix: "Under IRS Revenue Ruling 2008-5, an IRA repurchase triggers a permanent wash-sale loss.",
      },
      {
        mistake: "Thinking only purchases AFTER the sale count",
        fix: "Buying shares 15 days BEFORE selling older higher-cost lots at a loss also triggers a wash sale.",
      },
      {
        mistake: "Ignoring wash sales across multiple brokerages",
        fix: "Each broker only tracks its own Box 1g, but the IRS rule applies across ALL your accounts combined.",
      },
    ],
    tableTitle: "Wash-Sale Scenarios at a Glance",
    tableHeaders: ["Scenario", "Triggers Wash Sale?", "Tax Result"],
    tableRows: [
      ["Sell XYZ at loss, buy XYZ 20 days later (Taxable)", "Yes", "Loss deferred into new basis"],
      ["Sell XYZ at loss, buy XYZ 10 days later (IRA)", "Yes", "Loss PERMANENTLY disallowed"],
      ["Sell S&P 500 ETF at loss, buy Total Market ETF", "Generally No", "Loss deductible; stays invested"],
      ["Sell XYZ at loss, wait 31+ days, buy XYZ", "No", "Full loss deductible"],
    ],
    faqs: [
      {
        q: "Does the wash-sale rule apply to winning trades?",
        a: "No—you can sell a stock at a profit and buy it back immediately; wash sales only apply to losses.",
      },
      {
        q: "Where do wash sales appear on tax forms?",
        a: "In Box 1g of Form 1099-B and Column (g) of Form 8949.",
      },
    ],
  },
  {
    slug: "hysa-vs-money-market-cd-tbills",
    title: "HYSA vs. Money Market Fund vs. CD vs. T-Bills: After-Tax Math",
    subtitle: "Comparing liquidity, FDIC/SIPC protection, and real after-tax yield across all four US cash vehicles.",
    sourceTradition: "FDIC.gov & TreasuryDirect.gov Cash Standards",
    readTime: "6 min · visual + worked math",
    axiom:
      "The best home for your cash is not the highest advertised APY—it is the highest after-tax yield with instant access when life happens.",
    diagramType: "credit-yield-risk",
    regimeId: "rate-tightening-2022",
    regimeLabel: "Explore Rate-Cycle Regimes",
    deepAnalysis: [
      "When short-term interest rates sit at 4%–5%, parking $30,000–$100,000 in the wrong cash account quietly costs $1,000+ per year. Americans have four primary safe cash options: High-Yield Savings Accounts (HYSA), Brokerage Money Market Funds (MMF), Certificates of Deposit (CDs), and US Treasury Bills (T-Bills).",
      "While HYSAs and CDs carry FDIC insurance (up to $250,000 per depositor, per bank), their interest is fully taxed by both the IRS and your state. Treasury Money Market Funds and direct T-Bills exempt interest from state and local income taxes—giving residents of high-tax states an immediate after-tax advantage.",
    ],
    workedExample: {
      title: "Worked Example: $40,000 Emergency Fund at 4.50% Headline Rate (NY/CA Resident)",
      scenario:
        "You are in a 24% federal + 9% state tax bracket holding $40,000 cash ($1,800 gross annual interest).",
      steps: [
        "HYSA / CD (4.50%): Pay 24% federal ($432) + 9% state ($162) = $1,206 net (3.02% after-tax).",
        "US T-Bill / Treasury MMF (4.50%): Pay 24% federal ($432) + $0 state = $1,368 net (3.42% after-tax).",
        "Choosing T-Bills or a Treasury Money Market Fund earns +$162/year more with zero extra risk.",
      ],
      takeaway:
        "Use HYSAs for instant bill-pay liquidity and 4-to-13 week T-Bills (or Treasury MMFs) for larger reserves in taxed states.",
    },
    rules: [
      {
        heading: "1. Never Leave >$5,000 in a 0.01% Big-Bank Savings Account",
        summary:
          "On $30,000, 0.01% pays $3/year while 4.5% pays $1,350/year.",
      },
      {
        heading: "2. Avoid Bank CDs With Heavy Early-Withdrawal Penalties",
        summary:
          "T-Bills sold on a brokerage secondary market have no fixed 6-month interest penalty.",
      },
      {
        heading: "3. Keep Emergency Funds Under $250k Per FDIC Bank",
        summary:
          "Above $250,000, split across institutions or hold US Treasuries directly.",
      },
    ],
    pitfalls: [
      {
        mistake: "Locking emergency cash into an 18-month CD right before an unexpected expense",
        fix: "Use a 4-week T-Bill ladder or liquid Treasury Money Market Fund instead.",
      },
      {
        mistake: "Assuming a 'Prime' Money Market Fund is state-tax-exempt",
        fix: "Only 'US Treasury' funds (100% Treasury obligations) qualify for full state tax exemption—check the fund's year-end tax supplement.",
      },
      {
        mistake: "Chasing promotional 3-month teaser APYs that silently drop to 0.50%",
        fix: "Verify ongoing base APY or buy T-Bills directly at market auction rates.",
      },
    ],
    tableTitle: "Four US Cash Vehicles Compared",
    tableHeaders: ["Vehicle", "State Tax Exempt?", "Penalty-Free Exit?", "Backing"],
    tableRows: [
      ["US T-Bills (4–26 wk)", "Yes (100%)", "Yes (brokerage market)", "US Government"],
      ["Treasury Money Market Fund", "Yes (mostly/100%)", "Yes (T+1 cash)", "US Treasuries"],
      ["High-Yield Savings (HYSA)", "No", "Yes (1–3 days)", "FDIC ($250k)"],
      ["Bank CD", "No", "No (early penalty)", "FDIC ($250k)"],
    ],
    faqs: [
      {
        q: "Is a Money Market Fund FDIC insured?",
        a: "No—Money Market Funds are securities covered by SIPC (up to $500k against broker failure), while Treasury MMFs hold ultra-short US government debt.",
      },
      {
        q: "How fast can I get cash out of a Treasury Money Market Fund?",
        a: "Typically 1 business day (T+1) into your linked checking account.",
      },
    ],
  },
  {
    slug: "fica-taxes-explained",
    title: "FICA Taxes Explained: 7.65% W-2 vs. 15.3% Self-Employed",
    subtitle: "Why Social Security and Medicare taxes start at dollar one—with no standard deduction.",
    sourceTradition: "IRS.gov Topic No. 751 & SSA.gov Payroll Rules",
    readTime: "6 min · visual + worked math",
    axiom:
      "Unlike federal income tax, FICA payroll taxes have no standard deduction and apply from your very first dollar of earned income.",
    diagramType: "w2-anatomy",
    regimeId: "range-mean-reversion",
    regimeLabel: "Model FICA in Paycheck Estimator",
    deepAnalysis: [
      "Every US worker sees FICA (Federal Insurance Contributions Act) deducted from every paycheck: 6.2% for Social Security (up to the annual wage cap) plus 1.45% for Medicare (on all earned wages, plus an extra 0.9% Additional Medicare Tax above $200,000 Single / $250,000 Married). Your W-2 employer pays a matching 7.65% behind the scenes.",
      "When you work as a 1099 freelancer or sole proprietor, you act as both employer and employee—meaning you owe the combined 15.3% Self-Employment (SE) tax on 92.35% of your net business profit. The IRS softens this slightly by letting you deduct half of your SE tax as an above-the-line adjustment on Schedule 1.",
    ],
    workedExample: {
      title: "Worked Example: $70,000 W-2 Employee vs. $70,000 Net 1099 Contractor",
      scenario:
        "Compare payroll/SE taxes alone on $70,000 of W-2 salary vs. $70,000 of net Schedule C freelance profit.",
      steps: [
        "W-2 Employee: Pays 7.65% × $70,000 = $5,355 FICA (employer pays the other $5,355).",
        "1099 Contractor: SE taxable base = $70,000 × 92.35% = $64,645. Combined 15.3% SE tax = $9,891.",
        "The 1099 contractor deducts half ($4,945) from federal AGI—saving ~$1,088 in 22% income tax, leaving a ~$3,448 net payroll-tax disadvantage that 1099 rates must price in.",
      ],
      takeaway:
        "Never quote a 1099 hourly rate equal to a W-2 salary—build at least 15%–25% extra into 1099 rates for SE tax and benefits.",
    },
    rules: [
      {
        heading: "1. Use Payroll HSA Deductions to Save 7.65% FICA",
        summary:
          "HSA contributions through employer Section 125 payroll avoid both federal income tax AND FICA.",
      },
      {
        heading: "2. Remember Investment Income Is Exempt From FICA",
        summary:
          "Dividends, capital gains, and rental income do not trigger Social Security or Medicare payroll taxes.",
      },
      {
        heading: "3. Track the Social Security Wage Cap Across Two Jobs",
        summary:
          "If you switch W-2 jobs mid-year and combined wages exceed the SS cap, claim the excess SS withholding credit on Schedule 3.",
      },
    ],
    pitfalls: [
      {
        mistake: "Thinking 401(k) contributions reduce Social Security and Medicare taxes",
        fix: "Traditional 401(k)s reduce Box 1 federal income tax only—not Boxes 3 & 5 FICA.",
      },
      {
        mistake: "Forgetting quarterly 1040-ES payments for 15.3% SE tax",
        fix: "Even if your income tax is $0 after deductions, you still owe 15.3% SE tax on $400+ of net 1099 profit.",
      },
      {
        mistake: "Ignoring Additional 0.9% Medicare Tax when two spouses combine above $250k",
        fix: "Each employer withholds 0.9% only above $200k individually—adjust W-4 Step 4(c) if joint income crosses $250k.",
      },
    ],
    tableTitle: "FICA vs. SECA Rates (Primary Source: IRS.gov / SSA.gov)",
    tableHeaders: ["Worker Type", "Social Security", "Medicare", "Combined Rate"],
    tableRows: [
      ["W-2 Employee", "6.2% (up to annual cap)", "1.45% (all wages)", "7.65% (+employer 7.65%)"],
      ["1099 Self-Employed", "12.4% (on 92.35% net)", "2.90% (on 92.35% net)", "15.30% (50% deductible)"],
      ["High Earner Surtax", "N/A above cap", "+0.9% above $200k/$250k", "2.35% Medicare marginal"],
    ],
    faqs: [
      {
        q: "Do retirees still pay FICA tax on 401(k) or IRA withdrawals?",
        a: "No—FICA applies only to active earned wages and self-employment income, never to retirement distributions or Social Security benefits.",
      },
      {
        q: "Why does 1099 SE tax multiply net profit by 92.35%?",
        a: "It mirrors the W-2 rule where employees aren't taxed on the employer's 7.65% half of FICA (1 − 0.0765 = 0.9235).",
      },
    ],
  },
  {
    slug: "standard-deduction-vs-itemizing",
    title: "Standard Deduction vs. Itemizing: Exact US Math",
    subtitle: "Why ~90% of US households take the Standard Deduction—and when Schedule A actually wins.",
    sourceTradition: "IRS.gov Schedule A & Publication 17",
    readTime: "6 min · visual + worked math",
    axiom:
      "You only itemize on Schedule A when your qualifying deductions exceed your filing status's Standard Deduction.",
    diagramType: "capital-ladder",
    regimeId: "range-mean-reversion",
    regimeLabel: "Test Standard Deduction in Tax Tool",
    deepAnalysis: [
      "Every US filer chooses the larger of two tax reducers: the flat Standard Deduction ($15,750 Single / $31,500 Married Filing Jointly for 2026-era baselines) or the sum of itemized deductions on Schedule A. Because the Standard Deduction nearly doubled under modern tax law—and state/local tax (SALT) deductions were capped—roughly 9 out of 10 Americans come out ahead taking the Standard Deduction.",
      "Itemizing only wins when the sum of your mortgage interest, charitable gifts, SALT (subject to IRS cap), and qualifying medical expenses above 7.5% of AGI beats your Standard Deduction threshold.",
    ],
    workedExample: {
      title: "Worked Example: Married Homeowners With $18,000 Mortgage Interest",
      scenario:
        "A married couple filing jointly pays $18,000 in mortgage interest, $12,000 in state/property taxes (capped at $10,000 SALT), and $2,000 to charity.",
      steps: [
        "Total Itemized Deductions (Schedule A) = $18,000 + $10,000 (SALT cap) + $2,000 = $30,000.",
        "Married Standard Deduction = $31,500.",
        "Taking the Standard Deduction beats itemizing by $1,500—saving ~$330 extra in the 22% bracket with zero receipt tracking.",
      ],
      takeaway:
        "Don't buy a house 'for the mortgage tax deduction' without running Schedule A vs. the Standard Deduction first.",
    },
    rules: [
      {
        heading: "1. Compare Total Schedule A Against Your Standard Deduction",
        summary:
          "Only the excess above the Standard Deduction saves incremental tax.",
      },
      {
        heading: "2. Use 'Charitable Bunching' With a Donor-Advised Fund",
        summary:
          "Combine 3 years of charitable giving into 1 tax year to cross the itemizing threshold, then take the Standard Deduction the next 2 years.",
      },
      {
        heading: "3. Keep 401(k), HSA & Student Loan Interest Separate",
        summary:
          "Above-the-line adjustments work IN ADDITION to the Standard Deduction.",
      },
    ],
    pitfalls: [
      {
        mistake: "Thinking a $10,000 mortgage interest bill saves $10,000 in taxes",
        fix: "First, deductions reduce taxable income (not tax dollar-for-dollar); second, it only helps above the Standard Deduction.",
      },
      {
        mistake: "Forgetting that 1099 business expenses go on Schedule C, not Schedule A",
        fix: "Self-employed filers deduct business expenses on Schedule C AND still claim the full Standard Deduction.",
      },
      {
        mistake: "Ignoring state-level itemizing rules",
        fix: "Some states (like California or New York) have much lower state standard deductions where itemizing state-only still saves money.",
      },
    ],
    tableTitle: "Standard Deduction vs. Schedule A Comparison",
    tableHeaders: ["Item", "Standard Deduction", "Itemized (Schedule A)"],
    tableRows: [
      ["Documentation Needed", "None", "Receipts, 1098, charity letters"],
      ["SALT (State & Property Tax)", "Included flat", "Capped under federal Schedule A"],
      ["Above-the-Line (401k / HSA)", "Still allowed", "Still allowed"],
    ],
    faqs: [
      {
        q: "Can I take the Standard Deduction AND contribute to an IRA or HSA?",
        a: "Yes—IRA, HSA, and 401(k) deductions are completely separate from the Standard Deduction.",
      },
      {
        q: "Do seniors 65+ get a higher Standard Deduction?",
        a: "Yes—the IRS grants an additional standard deduction amount for filers age 65 or older or blind.",
      },
    ],
  },
  {
    slug: "backdoor-roth-ira-pro-rata-rule",
    title: "Backdoor Roth IRA Step-by-Step (and the Pro-Rata Trap)",
    subtitle: "How high earners legally fund a Roth IRA above IRS income limits—without Form 8606 surprises.",
    sourceTradition: "IRS.gov Form 8606 & Roth Conversion Rules",
    readTime: "7 min · visual + worked math",
    axiom:
      "The Backdoor Roth works cleanly only when your combined Traditional, SEP, and SIMPLE IRA balances are $0 on December 31.",
    diagramType: "capital-ladder",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Model Long-Term Roth Compounding",
    deepAnalysis: [
      "Direct Roth IRA contributions phase out for high-income US earners. However, Congress removed the income cap on Roth conversions in 2010, creating the legal 'Backdoor Roth IRA': (1) contribute after-tax (nondeductible) dollars to a Traditional IRA, then (2) convert that Traditional IRA balance to a Roth IRA, and (3) report the steps on IRS Form 8606.",
      "The #1 trap is the IRS Pro-Rata Rule. The IRS treats ALL of your non-Roth IRAs (Traditional, Rollover, SEP, and SIMPLE IRAs) as one giant combined bucket on December 31 of the conversion year. If you hold $93,000 in an old pre-tax Rollover IRA and convert $7,000 of new after-tax money, 93% of your conversion is taxed as ordinary income.",
    ],
    workedExample: {
      title: "Worked Example: Clean Backdoor ($0 Pre-Tax IRA) vs. Pro-Rata Trap ($93,000 Rollover IRA)",
      scenario:
        "A high earner contributes $7,000 nondeductible to a Traditional IRA and converts $7,000 to Roth.",
      steps: [
        "Scenario A ($0 pre-tax IRA balance on Dec 31): 100% of the $7,000 conversion is tax-free basis recovery ($0 tax owed).",
        "Scenario B ($93,000 Rollover IRA sits at another broker on Dec 31): Total IRA pool = $100,000 ($7,000 after-tax = 7%).",
        "Under Form 8606 Pro-Rata math, only 7% ($490) is tax-free—and 93% ($6,510) is taxed as ordinary income right away.",
      ],
      takeaway:
        "Before doing a Backdoor Roth, roll any pre-tax Traditional/Rollover IRA balances into your current employer's 401(k) so your Dec 31 pre-tax IRA balance is $0.",
    },
    rules: [
      {
        heading: "1. Zero Out Pre-Tax IRAs Before December 31",
        summary:
          "401(k) and 403(b) balances do NOT count toward the IRA Pro-Rata Rule—rolling old IRAs into a 401(k) clears the path.",
      },
      {
        heading: "2. Convert Shortly After Contributing",
        summary:
          "Leave the contribution in a money market fund for 1–3 days until settled, then convert so minimal taxable earnings accrue.",
      },
      {
        heading: "3. File IRS Form 8606 Every Year You Do It",
        summary:
          "Form 8606 proves to the IRS that your contribution was already taxed so you aren't double-taxed.",
      },
    ],
    pitfalls: [
      {
        mistake: "Forgetting a $40,000 SEP IRA or old Rollover IRA exists at another brokerage",
        fix: "Check every IRA in your name (spouse's IRAs are separate and do NOT trigger your Pro-Rata).",
      },
      {
        mistake: "Leaving $50 of earned interest behind in the Traditional IRA after converting",
        fix: "Convert the full balance including pennies of interest; small residual gains are negligible to pay tax on.",
      },
      {
        mistake: "Accidentally clicking 'Withhold Taxes' during the Roth conversion",
        fix: "Select 0% tax withholding when converting—otherwise withheld dollars count as an early withdrawal penalty.",
      },
    ],
    tableTitle: "Backdoor Roth IRA Checklist (IRS Form 8606)",
    tableHeaders: ["Step", "Action", "Critical Check"],
    tableRows: [
      ["1", "Clear pre-tax Traditional/SEP/SIMPLE IRAs", "Balance = $0 on Dec 31"],
      ["2", "Contribute nondeductible to Traditional IRA", "Stay within annual IRA cap"],
      ["3", "Convert full balance to Roth IRA", "Select 0% tax withholding"],
      ["4", "File Form 8606 with Form 1040", "Records after-tax basis"],
    ],
    faqs: [
      {
        q: "Does my spouse's Traditional IRA trigger the Pro-Rata Rule on my Backdoor Roth?",
        a: "No—the 'I' in IRA stands for Individual; only IRAs in your own SSN count toward your Pro-Rata calculation.",
      },
      {
        q: "Is there a waiting period between contributing and converting?",
        a: "There is no statutory waiting period—most investors wait 1–5 business days only for the deposit to settle at the brokerage.",
      },
    ],
  },
  {
    slug: "hsa-stealth-retirement-account",
    title: "Using an HSA as a Stealth Retirement Account (Shoebox Strategy)",
    subtitle: "How the US Health Savings Account delivers a triple tax advantage nobody else matches.",
    sourceTradition: "IRS.gov Publication 969 · Health Savings Accounts",
    readTime: "6 min · visual + worked math",
    axiom:
      "An HSA is the only US account that is tax-deductible going in, tax-free while compounding, and tax-free coming out for medical costs.",
    diagramType: "compounding",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Model Triple-Tax Compounding",
    deepAnalysis: [
      "If you are enrolled in an eligible High-Deductible Health Plan (HDHP), the Health Savings Account (HSA) beats both a 401(k) and a Roth IRA in pure tax math. Payroll HSA contributions skip federal income tax, state income tax (in 48 states), AND 7.65% FICA payroll tax. Inside the account, investments grow tax-free; withdrawals for qualified medical expenses are 100% tax-free.",
      "The 'Shoebox Strategy' takes this one step further: instead of swiping your HSA debit card for a $200 doctor visit today, pay out-of-pocket from checking, scan the EOB/receipt into cloud storage, and leave your HSA invested in a low-cost S&P 500 ETF for 20 years. Under current IRS rules, there is no deadline to reimburse yourself—allowing decades of tax-free compounding before pulling the cash out tax-free.",
    ],
    workedExample: {
      title: "Worked Example: Investing $4,000/Year in an HSA for 25 Years at 8%",
      scenario:
        "An earner contributes $4,000/year via payroll (saving 22% federal + 7.65% FICA + 5% state = 34.65% upfront tax) and invests it rather than spending it.",
      steps: [
        "Upfront tax savings = $1,386/year ($34,650 saved over 25 years).",
        "Invested balance at 8% over 25 years grows to ~$292,424 (100% tax-free for medical or saved receipts).",
        "Even after age 65, if you somehow lack medical receipts, non-medical HSA withdrawals act just like a Traditional IRA (no penalty, ordinary income tax only).",
      ],
      takeaway:
        "Move idle HSA cash above your bank minimum into low-cost index ETFs—don't leave $20,000 sitting in a 0.10% HSA checking account.",
    },
    rules: [
      {
        heading: "1. Invest Your HSA Balance in Low-Cost Index Funds",
        summary:
          "Transfer or invest inside a zero-fee HSA custodian (e.g., Fidelity HSA) if your employer HSA charges high monthly fees.",
      },
      {
        heading: "2. Contribute via Payroll for the Extra 7.65% FICA Break",
        summary:
          "Direct bank transfers still save income tax, but payroll Section 125 deductions save FICA too.",
      },
      {
        heading: "3. Archive Every Final EOB & Receipt Digitally",
        summary:
          "Store PDFs by year so any future tax-free reimbursement is 100% audit-ready.",
      },
    ],
    pitfalls: [
      {
        mistake: "Thinking an HSA is 'use it or lose it' like an FSA",
        fix: "HSA dollars roll over forever, stay yours if you leave your job, and compound for life.",
      },
      {
        mistake: "Reimbursing a receipt you already paid with HSA funds or deducted on Schedule A",
        fix: "Never double-dip: track reimbursed vs. unreimbursed receipts cleanly in a spreadsheet.",
      },
      {
        mistake: "Living in California or New Jersey and forgetting state HSA rules",
        fix: "CA and NJ do not recognize federal HSA tax breaks at the state level—track cost basis for state returns.",
      },
    ],
    tableTitle: "Tax Shield Comparison: HSA vs. 401(k) vs. Roth IRA",
    tableHeaders: ["Account", "Tax Break In", "Tax-Free Growth", "Tax-Free Out"],
    tableRows: [
      ["HSA (Medical / Receipts)", "Yes (+FICA via payroll)", "Yes", "Yes (100% tax-free)"],
      ["Traditional 401(k) / IRA", "Yes (Income tax only)", "Yes", "No (taxed at withdrawal)"],
      ["Roth IRA / 401(k)", "No (After-tax)", "Yes", "Yes (100% tax-free)"],
    ],
    faqs: [
      {
        q: "Can I keep using my HSA if I switch off an HDHP health plan later?",
        a: "You cannot make new contributions once off an HDHP, but existing funds stay invested and spendable tax-free forever.",
      },
      {
        q: "What happens to an HSA after age 65?",
        a: "The 20% non-medical penalty disappears at 65; medical/Medicare Part B & D withdrawals stay 100% tax-free, and non-medical withdrawals are taxed like a Traditional IRA.",
      },
    ],
  },
  {
    slug: "rent-vs-buy-5-percent-rule",
    title: "Renting vs. Buying in the US: The 5% Rule & True Net Worth Math",
    subtitle: "Why rent is not 'throwing money away'—and how to calculate unrecoverable housing costs.",
    sourceTradition: "Ben Felix 5% Rule & Real Estate Opportunity Cost",
    readTime: "6 min · visual + worked math",
    axiom:
      "Both renting and owning have unrecoverable costs; the winning choice is whichever leaves you with higher net worth after opportunity cost.",
    diagramType: "capital-ladder",
    regimeId: "rate-tightening-2022",
    regimeLabel: "Model Housing in Rent vs. Buy Tool",
    deepAnalysis: [
      "The oldest cliché in personal finance claims that paying rent is 'throwing money away' while a mortgage is 'forced savings.' In reality, homeowners pay three large unrecoverable expenses every month: mortgage interest, property taxes, and maintenance/repairs (plus ~9% round-trip closing and agent selling fees).",
      "The 5% Rule gives you an instant sanity check: multiply a home's purchase price by 5% (roughly 1% property tax + 1% maintenance + ~3% cost of capital/interest) and divide by 12. If you can rent a comparable home for well below that monthly threshold—and diligently invest your down payment and monthly savings in index funds—renting frequently builds higher 10-year net worth.",
    ],
    workedExample: {
      title: "Worked Example: $500,000 Home vs. $2,100/Month Comparable Rent",
      scenario:
        "You are choosing between buying a $500,000 home (20% down = $100k + $15k closing) at 6.5% APR vs. renting for $2,100/mo and investing the difference at 8%.",
      steps: [
        "5% Rule Break-Even Rent = ($500,000 × 0.05) ÷ 12 = $2,083/month unrecoverable ownership cost.",
        "Actual buyer monthly outflow ($2,528 P&I + $500 property tax + $417 maintenance = $3,445/mo) exceeds rent ($2,100) by $1,345/month in Year 1.",
        "Over a 5-year stay, 9% round-trip transaction fees ($45,000) typically keep renting ahead; over a 10+ year stay with rising rents, buying often catches up.",
      ],
      takeaway:
        "Never buy a primary residence for less than a 5-to-7 year horizon unless local rent exceeds the 5% Rule by a wide margin.",
    },
    rules: [
      {
        heading: "1. Commit to at Least a 5–7 Year Horizon Before Buying",
        summary:
          "3% buyer closing + 6% seller commission consumes ~9% of home equity on short moves.",
      },
      {
        heading: "2. Only Count Rent vs. Invest If You Actually Invest the Savings",
        summary:
          "Renting only wins financially if you automate the down payment and monthly savings into index ETFs.",
      },
      {
        heading: "3. Budget 1%–1.5% of Home Value Annually for Repairs",
        summary:
          "Roofs, HVACs, and plumbing are lumpy—not $0—even in newly renovated homes.",
      },
    ],
    pitfalls: [
      {
        mistake: "Comparing only a monthly mortgage P&I payment against monthly rent",
        fix: "Add property taxes, homeowners insurance, HOA, and 1% maintenance to compare true monthly cost.",
      },
      {
        mistake: "Buying at the absolute top of lender pre-approval ('house poor')",
        fix: "Keep total housing costs (PITI + HOA) ≤ 28%–30% of gross income.",
      },
      {
        mistake: "Assuming home prices always rise 6%–8% per year everywhere",
        fix: "Model conservative 3%–3.5% long-term appreciation in our Rent vs. Buy Calculator.",
      },
    ],
    tableTitle: "Unrecoverable Costs: Renting vs. Owning",
    tableHeaders: ["Cost Category", "Renter", "Homeowner"],
    tableRows: [
      ["Monthly Base", "100% Rent", "Mortgage Interest (front-loaded)"],
      ["Taxes & Repairs", "$0", "Property Tax + 1% Maintenance + HOA"],
      ["Transaction Friction", "Moving truck only", "~3% Buy + ~6% Sell Closing Costs"],
    ],
    faqs: [
      {
        q: "Does the 5% Rule change when mortgage rates are 7% vs. 3%?",
        a: "Yes—at 7% mortgage rates, the true unrecoverable cost of owning sits closer to 6%–6.5% of home value per year.",
      },
      {
        q: "Where can I run my exact numbers?",
        a: "Use our interactive Rent vs. Buy 10-Year Net Worth Calculator under Calculators.",
      },
    ],
  },
  {
    slug: "how-to-remove-pmi-early",
    title: "How PMI Works and How to Remove It Early",
    subtitle: "Using the federal Homeowners Protection Act to cancel Private Mortgage Insurance years ahead of schedule.",
    sourceTradition: "CFPB.gov Homeowners Protection Act (HPA)",
    readTime: "5 min · visual + worked math",
    axiom:
      "Once your loan-to-value drops to 80%, you have the legal right to request PMI cancellation—don't wait for automatic 78% removal.",
    diagramType: "margin",
    regimeId: "range-mean-reversion",
    regimeLabel: "Model Equity & Debt Paydown",
    deepAnalysis: [
      "Conventional mortgage borrowers who put less than 20% down pay Private Mortgage Insurance (PMI)—typically 0.4% to 1.2% of the original loan amount per year—which protects the LENDER, not you. On a $400,000 loan, 0.8% PMI costs $267/month ($3,200/year) with zero equity benefit.",
      "Under the federal Homeowners Protection Act (HPA), conventional borrowers have two milestones: you may request PMI cancellation in writing once your principal balance reaches 80% of the original purchase price (LTV = 80%), or lenders must terminate it automatically at 78% LTV. If your home appreciated significantly, many servicers also allow early removal based on a new appraisal after 2 years.",
    ],
    workedExample: {
      title: "Worked Example: Saving $4,800 by Requesting Cancellation at 80% LTV",
      scenario:
        "You bought a $400,000 home with 10% down ($360,000 loan) and pay $240/month in PMI.",
      steps: [
        "80% of original $400,000 value = $320,000 loan balance (requiring $40,000 principal paydown).",
        "Instead of waiting ~5.5 years for automatic 78% termination ($312,000), paying extra principal or proving appreciation hits 80% LTV 20 months earlier.",
        "20 months × $240/month PMI = $4,800 saved cash (minus a ~$500 appraisal if appreciation-based).",
      ],
      takeaway:
        "Check your loan statement today—if your balance is near 80% of original value (or 75%–80% of current market value), email your servicer's PMI department.",
    },
    rules: [
      {
        heading: "1. Request Cancellation in Writing at 80% Original LTV",
        summary:
          "You must have a clean 12–24 month payment history and no second liens.",
      },
      {
        heading: "2. Distinguish Conventional PMI From FHA MIP",
        summary:
          "FHA loans with <10% down carry Mortgage Insurance Premium (MIP) for the LIFE of the loan—requiring a conventional refinance to remove.",
      },
      {
        heading: "3. Check Your Servicer's Appraisal Rule After Year 2",
        summary:
          "Fannie Mae/Freddie Mac rules often allow PMI removal at 75% current LTV (years 2–5) or 80% current LTV (after 5 years).",
      },
    ],
    pitfalls: [
      {
        mistake: "Waiting silently for the lender to cancel PMI at 80%",
        fix: "Automatic termination only triggers at 78%—you must proactively request cancellation at 80%.",
      },
      {
        mistake: "Ordering an independent appraisal yourself before asking the servicer",
        fix: "Lenders only accept an appraisal ordered through their approved AMC.",
      },
      {
        mistake: "Assuming FHA mortgage insurance falls off at 20% equity",
        fix: "Compare total FHA MIP cost vs. conventional 5% down before choosing your loan.",
      },
    ],
    tableTitle: "PMI Removal Rules (Conventional Loans)",
    tableHeaders: ["Milestone", "LTV Threshold", "How It Triggers"],
    tableRows: [
      ["Borrower Request (Original Value)", "80% LTV", "Written request + good payment history"],
      ["Automatic Termination", "78% LTV", "Mandatory by federal law (HPA)"],
      ["Appreciation-Based (Yr 2–5)", "75% Current Value", "Servicer-ordered appraisal (~$500)"],
    ],
    faqs: [
      {
        q: "Does removing PMI lower my interest rate?",
        a: "No—your mortgage rate stays identical, but your total monthly payment drops immediately by the PMI amount.",
      },
      {
        q: "Can I put 5% down and remove PMI in 2 years?",
        a: "Yes, if principal paydown plus home price appreciation (or renovations) pushes equity to your servicer's threshold.",
      },
    ],
  },
  {
    slug: "15-year-vs-30-year-mortgage",
    title: "15-Year vs. 30-Year Mortgage + Investing the Difference",
    subtitle: "Why locking a 30-year mortgage and investing the payment gap often beats a 15-year note.",
    sourceTradition: "Amortization & Liquidity Arbitrage",
    readTime: "6 min · visual + worked math",
    axiom:
      "You can always pay a 30-year mortgage on a 15-year schedule—but you can never turn a required 15-year payment down during a layoff.",
    diagramType: "compounding",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Compare Compounding vs. Debt Paydown",
    deepAnalysis: [
      "A 15-year fixed mortgage typically carries a 0.50%–0.75% lower interest rate than a 30-year fixed mortgage and saves hundreds of thousands in lifetime interest. For buyers prioritizing being completely debt-free fast, a 15-year note looks unbeatable on paper.",
      "However, there is a hidden tradeoff: liquidity and opportunity cost. The 15-year mortgage locks you into a mandatory ~40%–50% higher monthly payment for 180 months. Taking a 30-year mortgage keeps your required obligation low during emergencies while letting you invest the monthly cash-flow difference into diversified equities (or make voluntary extra principal payments whenever cash flow is strong).",
    ],
    workedExample: {
      title: "Worked Example: $400,000 Loan — 15-Yr (5.75%) vs. 30-Yr (6.50%)",
      scenario:
        "Compare a $400,000 15-year note at 5.75% vs. a 30-year note at 6.50%, investing the $793/month difference at 8.5%.",
      steps: [
        "15-Year Monthly P&I = $3,322/mo (Total Interest = $197,900; paid off at Year 15).",
        "30-Year Monthly P&I = $2,528/mo (Difference = $794/mo available to invest or save).",
        "At Year 15, $794/month invested at 8.5% grows to ~$284,000—while remaining 30-year loan balance is ~$282,000, leaving you effectively able to pay off the house in cash OR keep compounding!",
      ],
      takeaway:
        "Take the 30-year for flexibility and liquidity—unless the 15-year payment fits easily below 20% of gross income.",
    },
    rules: [
      {
        heading: "1. Value Mandatory Payment Flexibility",
        summary:
          "During a job loss or business downturn, a lower required 30-year payment dramatically lowers default risk.",
      },
      {
        heading: "2. Max 401(k) Match, HSA & Roth IRA Before Extra Mortgage Principal",
        summary:
          "Tax-advantaged equity compounding usually beats paying down a 6% mortgage.",
      },
      {
        heading: "3. Make Voluntary Principal-Only Payments When Desired",
        summary:
          "Confirm your US mortgage has zero prepayment penalty (standard on conventional/FHA loans).",
      },
    ],
    pitfalls: [
      {
        mistake: "Spending the 30-year monthly difference on lifestyle instead of investing it",
        fix: "Automate the monthly difference into your brokerage or 401(k) on payday.",
      },
      {
        mistake: "Assuming home equity is liquid during an emergency",
        fix: "You cannot sell a bedroom to buy groceries—cash and brokerage ETFs are liquid; home equity requires selling or borrowing.",
      },
      {
        mistake: "Paying extra principal on a locked 2.75%–3.5% legacy mortgage",
        fix: "Keep that cheap fixed debt and earn 4.5%+ in T-Bills or invest long-term.",
      },
    ],
    tableTitle: "15-Year vs. 30-Year Mortgage ($400,000 Loan)",
    tableHeaders: ["Dimension", "15-Year Fixed (5.75%)", "30-Year Fixed (6.50%)"],
    tableRows: [
      ["Monthly P&I", "$3,322", "$2,528"],
      ["Total Interest (Full Term)", "~$197,900", "~$510,200"],
      ["Required Obligation Risk", "High", "Low (optional extra paydown)"],
    ],
    faqs: [
      {
        q: "How fast does one extra mortgage payment per year pay off a 30-year loan?",
        a: "Making 13 payments a year (or bi-weekly half-payments) typically shaves ~4 to 5 years off a 30-year mortgage.",
      },
      {
        q: "Can I refinance from a 30-year to a 15-year later?",
        a: "Yes, if rates drop enough to justify closing costs.",
      },
    ],
  },
  {
    slug: "section-121-home-sale-exclusion",
    title: "Section 121 Home Sale Exclusion: $250k / $500k Tax-Free Gain",
    subtitle: "How the IRS 2-out-of-5-year residency rule lets US homeowners keep up to $500,000 in profit tax-free.",
    sourceTradition: "IRS.gov Publication 523 · Selling Your Home",
    readTime: "5 min · visual + worked math",
    axiom:
      "Owning and living in your primary home for 2 of the last 5 years lets you exclude up to $250,000 ($500,000 married) of capital gain legally.",
    diagramType: "capital-ladder",
    regimeId: "range-mean-reversion",
    regimeLabel: "Model Capital Preservation",
    deepAnalysis: [
      "Under Internal Revenue Code Section 121 (IRS Publication 523), profits on the sale of your primary residence receive one of the most generous tax breaks in US law. If you owned AND lived in the home as your main residence for at least 24 months out of the 5 years prior to the sale date, you can exclude up to $250,000 of capital gain (Single) or $500,000 (Married Filing Jointly) from federal capital gains tax.",
      "Better yet, you can raise your home's cost basis by adding documented capital improvements (new roof, kitchen remodel, room addition—not routine repairs like painting) and subtracting agent commissions/closing costs when calculating your net gain.",
    ],
    workedExample: {
      title: "Worked Example: Married Couple Selling a Home Bought for $350,000",
      scenario:
        "A married couple bought a house for $350,000, spent $50,000 on a documented roof/kitchen remodel, lived there 4 years, and sells for $850,000 ($51,000 selling costs).",
      steps: [
        "Amount Realized = $850,000 − $51,000 selling costs = $799,000.",
        "Adjusted Cost Basis = $350,000 purchase + $50,000 improvements = $400,000.",
        "Net Capital Gain = $799,000 − $400,000 = $399,000 — completely covered under the $500,000 Married exclusion ($0 federal tax owed).",
      ],
      takeaway:
        "Keep a permanent folder of every major home-improvement receipt—every documented $10,000 in improvements shields $10,000 of future gain.",
    },
    rules: [
      {
        heading: "1. Verify Both the 2-Year Ownership AND 2-Year Residency Tests",
        summary:
          "The 24 months do not even have to be consecutive within the 5-year lookback window.",
      },
      {
        heading: "2. Track Capital Improvements vs. Routine Maintenance",
        summary:
          "New HVAC, roof, or additions increase cost basis; lawn care or repainting does not.",
      },
      {
        heading: "3. Watch Depreciation Recapture If You Ever Rented It Out",
        summary:
          "Section 121 does not exclude prior rental depreciation recapture—consult IRS Pub 523 if converting a rental.",
      },
    ],
    pitfalls: [
      {
        mistake: "Selling at Month 22 instead of waiting 2 months for Month 24",
        fix: "Selling before 24 months can forfeit the full exclusion (unless you qualify for a partial job/health exception).",
      },
      {
        mistake: "Throwing away remodeling invoices before selling",
        fix: "Save contractor invoices and permits digitally—they directly lower taxable gain above $250k/$500k.",
      },
      {
        mistake: "Thinking you must 'buy a more expensive house' to avoid tax (repealed in 1997)",
        fix: "You do NOT need to reinvest proceeds into another home to claim Section 121.",
      },
    ],
    tableTitle: "Section 121 Exclusion Limits (Primary Source: IRS.gov Pub 523)",
    tableHeaders: ["Filing Status", "Tax-Free Gain Cap", "Use Frequency"],
    tableRows: [
      ["Single", "Up to $250,000", "Once every 2 years"],
      ["Married Filing Jointly", "Up to $500,000", "Once every 2 years"],
    ],
    faqs: [
      {
        q: "Can I use Section 121 more than once in my life?",
        a: "Yes—you can use it repeatedly as long as you haven't claimed it on another home sale within the prior 2 years.",
      },
      {
        q: "What if I move for a new job before 2 years?",
        a: "IRS Publication 523 allows a prorated partial exclusion for qualifying work relocations, health events, or unforeseen circumstances.",
      },
    ],
  },
  {
    slug: "w2-vs-1099-contractor-breakeven",
    title: "W-2 vs. 1099 Contractor: How Much More You Must Charge",
    subtitle: "Why $50/hr on a W-2 requires $70–$80/hr on a 1099 just to break even after taxes and benefits.",
    sourceTradition: "IRS.gov Self-Employment & Contractor Economics",
    readTime: "6 min · visual + worked math",
    axiom:
      "A 1099 rate must cover your salary PLUS employer FICA (7.65%), health insurance, 401(k) match, unpaid PTO, and unbillable admin hours.",
    diagramType: "w2-anatomy",
    regimeId: "range-mean-reversion",
    regimeLabel: "Calculate Your Rate in W-2 vs 1099 Tool",
    deepAnalysis: [
      "Employees who switch to independent contracting often multiply their old hourly wage by 1.15× and wonder why they feel broke. On a W-2, your employer quietly pays 7.65% matching FICA payroll tax, subsidizes $6,000–$12,000/year in health insurance, matches 3%–5% into your 401(k), and pays you for 20+ days of PTO and holidays.",
      "As a 1099 contractor, you pay both halves of FICA (15.3% SE tax), buy your own health plan, fund your own retirement, earn $0 when sick or on vacation, and spend 15%–25% of your week on unpaid invoicing, accounting, and client acquisition. Most consultants need a 1.40× to 1.65× hourly multiplier simply to maintain identical take-home wealth.",
    ],
    workedExample: {
      title: "Worked Example: Replacing a $95,000 W-2 Job ($46/hr Nominal)",
      scenario:
        "A $95,000 W-2 employee receives $7,200/yr health insurance, a 4% ($3,800) 401(k) match, and 20 days PTO/holidays.",
      steps: [
        "True W-2 Compensation = $95,000 + $7,200 health + $3,800 match + $7,268 employer FICA = $113,268/yr.",
        "Adding $3,000/yr business software/liability overhead = $116,268 required annual gross.",
        "At 48 working weeks × 35 billable hrs/wk (1,680 hrs) = $70/hr pure break-even (1.52× nominal W-2), or $80/hr target with a 15% risk margin.",
      ],
      takeaway:
        "Run our W-2 vs. 1099 Break-Even Calculator before quoting any US consulting contract.",
    },
    rules: [
      {
        heading: "1. Quote on 1,500–1,700 Billable Hours, Not 2,080",
        summary:
          "Nobody bills 40 hours every single week for 52 weeks without burnout or gaps between clients.",
      },
      {
        heading: "2. Open a Separate Business Checking & 30% Tax Reserve",
        summary:
          "Transfer 25%–30% of every paid invoice immediately into T-Bills or a business HYSA for Form 1040-ES.",
      },
      {
        heading: "3. Leverage Solo 401(k) & QBI 20% Deductions",
        summary:
          "Proper tax planning (Solo 401k + Section 199A QBI) is how 1099 earners pull ahead of W-2 peers.",
      },
    ],
    pitfalls: [
      {
        mistake: "Accepting a 1099 contract at your old W-2 hourly rate",
        fix: "Explain to the client that independent rates cover payroll taxes, insurance, and zero-benefits overhead.",
      },
      {
        mistake: "Waiting until April to realize you owe 15.3% SE tax + income tax",
        fix: "Pay quarterly estimated taxes using IRS Safe Harbor rules.",
      },
      {
        mistake: "Skipping general/professional liability insurance",
        fix: "A basic E&O or LLC structure protects personal savings from contract disputes.",
      },
    ],
    tableTitle: "W-2 vs. 1099 Hidden Cost Breakdown",
    tableHeaders: ["Cost Item", "W-2 Employee", "1099 Contractor"],
    tableRows: [
      ["FICA / SE Tax", "7.65% (employer pays other 7.65%)", "15.3% (on 92.35% net profit)"],
      ["Health & 401(k) Match", "Employer-subsidized", "100% self-funded"],
      ["Paid Time Off", "2–4+ weeks paid", "$0 when not billing"],
    ],
    faqs: [
      {
        q: "Can a 1099 contractor deduct health insurance premiums?",
        a: "Yes—the Self-Employed Health Insurance Deduction lets eligible 1099 earners deduct premiums above-the-line on Schedule 1.",
      },
      {
        q: "Do I need an LLC before taking 1099 work?",
        a: "No—you can start immediately as a Sole Proprietor using your SSN/EIN, though a single-member LLC adds liability separation.",
      },
    ],
  },
  {
    slug: "solo-401k-vs-sep-ira",
    title: "Solo 401(k) vs. SEP IRA: Which Shelters More Income?",
    subtitle: "Why a Solo 401(k) lets moderate-income freelancers shelter nearly double what a SEP IRA allows.",
    sourceTradition: "IRS.gov Publication 560 · Retirement Plans for Small Business",
    readTime: "6 min · visual + worked math",
    axiom:
      "At $60,000–$120,000 of freelance profit, a Solo 401(k) dramatically beats a SEP IRA—and preserves your Backdoor Roth path.",
    diagramType: "capital-ladder",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Model Retirement Compounding",
    deepAnalysis: [
      "Self-employed earners with no full-time W-2 employees have two powerhouse retirement options: the SEP IRA and the Solo 401(k) (One-Participant 401k). While both share the same overall annual ceiling (~$70,000+ depending on age/year), how you reach that ceiling differs dramatically.",
      "A SEP IRA only allows 'employer' profit-sharing contributions—capped at 20% of net self-employment earnings (after the half-SE-tax adjustment). A Solo 401(k) lets you contribute BOTH as the 'employee' (100% of net earnings up to the $24,500 employee limit) AND as the 'employer' (20% profit sharing). Even better, Solo 401(k)s offer Roth buckets and do NOT trigger the Backdoor Roth IRA Pro-Rata Rule.",
    ],
    workedExample: {
      title: "Worked Example: $80,000 Net Schedule C Freelance Profit",
      scenario:
        "A solo consultant earns $80,000 net profit (~$74,347 after half-SE-tax deduction) and wants to shelter maximum retirement dollars.",
      steps: [
        "SEP IRA Maximum: Limited strictly to 20% × $74,347 = ~$14,869.",
        "Solo 401(k) Maximum: $24,500 employee deferral + ~$14,869 employer profit-sharing = ~$39,369 sheltered!",
        "The Solo 401(k) lets you shelter +$24,500 MORE on the exact same $80,000 freelance profit.",
      ],
      takeaway:
        "Choose a Solo 401(k) over a SEP IRA unless you have W-2 employees (other than a spouse) or need an ultra-late post-year-end setup.",
    },
    rules: [
      {
        heading: "1. Open Your Solo 401(k) Before December 31",
        summary:
          "To make employee deferrals for the current tax year, adopt the Solo 401(k) plan before Dec 31.",
      },
      {
        heading: "2. Keep Backdoor Roth Clear With a Solo 401(k)",
        summary:
          "SEP IRA balances count toward the Form 8606 Pro-Rata Rule; Solo 401(k) balances do NOT.",
      },
      {
        heading: "3. File Form 5500-EZ Once Balance Crosses $250,000",
        summary:
          "Once combined Solo 401(k) assets exceed $250k at year-end, file the simple Form 5500-EZ by July 31.",
      },
    ],
    pitfalls: [
      {
        mistake: "Opening a SEP IRA and accidentally wrecking your Backdoor Roth IRA",
        fix: "Roll SEP IRA funds into a Solo 401(k) before Dec 31 to clear the Pro-Rata trap.",
      },
      {
        mistake: "Contributing 25% of gross Schedule C profit instead of 20% of adjusted net",
        fix: "The '25% of W-2 compensation' rule translates to ~20% of net Schedule C profit for sole proprietors.",
      },
      {
        mistake: "Forgetting to coordinate employee 401(k) limits if you also have a day-job W-2 401(k)",
        fix: "The $24,500 employee limit is shared per person across ALL 401(k)s combined.",
      },
    ],
    tableTitle: "Solo 401(k) vs. SEP IRA Comparison",
    tableHeaders: ["Feature", "Solo 401(k)", "SEP IRA"],
    tableRows: [
      ["Max Shelter at $80k Profit", "~$39,369", "~$14,869"],
      ["Roth Contribution Option", "Yes (many providers)", "Limited / less common"],
      ["Triggers Backdoor Roth Pro-Rata?", "No", "Yes"],
    ],
    faqs: [
      {
        q: "Can I have both a W-2 401(k) and a Solo 401(k) for my side hustle?",
        a: "Yes—your employee deferral limit is shared across both plans, while each unrelated employer gets its own employer profit-sharing room.",
      },
      {
        q: "Can my spouse participate in my Solo 401(k)?",
        a: "Yes—a spouse legitimately working in the business is the one exception allowed inside a Solo 401(k).",
      },
    ],
  },
  {
    slug: "quarterly-estimated-taxes-1040-es",
    title: "Quarterly Estimated Taxes (Form 1040-ES & IRS Safe Harbor)",
    subtitle: "The 4 IRS payment dates and how the Safe Harbor rule guarantees zero underpayment penalties.",
    sourceTradition: "IRS.gov Form 1040-ES & Safe Harbor Rules",
    readTime: "5 min · visual + worked math",
    axiom:
      "Paying 100% of last year's total tax (110% if AGI > $150k) via withholding or quarterly payments legally shields you from IRS underpayment penalties.",
    diagramType: "w2-anatomy",
    regimeId: "range-mean-reversion",
    regimeLabel: "Model Cash Flow in Paycheck Tool",
    deepAnalysis: [
      "The US tax system is 'pay-as-you-go.' While W-2 employees satisfy this automatically through payroll withholding, 1099 freelancers, landlords, and active traders expecting to owe $1,000+ at tax time must send quarterly estimated payments via Form 1040-ES (easily paid online at IRS.gov/payments).",
      "Note that IRS 'quarters' are NOT spaced evenly every 3 months: Q1 covers Jan–Mar (due April 15), Q2 covers Apr–May (due June 15), Q3 covers Jun–Aug (due September 15), and Q4 covers Sep–Dec (due January 15). Using the Safe Harbor rule eliminates guessing when your income fluctuates wildly.",
    ],
    workedExample: {
      title: "Worked Example: Using the 100% Safe Harbor Rule",
      scenario:
        "Last year your total federal tax (Form 1040 Line 24) was $16,000. This year your freelance income jumps and you expect to owe $28,000.",
      steps: [
        "Because last year's AGI was under $150,000, your Safe Harbor target is 100% of last year's tax ($16,000).",
        "Send $4,000 × 4 quarters via IRS Direct Pay ($16,000 total) and park the extra $12,000 tax reserve in 4.5% US T-Bills.",
        "Pay the remaining $12,000 on April 15 with $0 underpayment penalty—while keeping the T-Bill interest you earned all year.",
      ],
      takeaway:
        "If you also have a W-2 job, raising W-2 Step 4(c) withholding counts as paid evenly all year—often skipping 1040-ES paperwork altogether.",
    },
    rules: [
      {
        heading: "1. Calendar All 4 Uneven IRS Due Dates",
        summary:
          "April 15, June 15, September 15, and January 15 (shifted to next business day on weekends/holidays).",
      },
      {
        heading: "2. Pay Online via IRS Direct Pay or EFTPS",
        summary:
          "Save PDF confirmation numbers—paper checks get delayed or misapplied.",
      },
      {
        heading: "3. Check Your State's Quarterly Vouchers Too",
        summary:
          "Most income-tax states require separate quarterly estimated payments alongside federal Form 1040-ES.",
      },
    ],
    pitfalls: [
      {
        mistake: "Assuming Q2 is due July 15 instead of June 15",
        fix: "Q2 is only a 2-month period (April–May) and is due June 15.",
      },
      {
        mistake: "Spending your 30% tax reserve during a slow month",
        fix: "Keep tax reserves in a separate high-yield account or T-Bills.",
      },
      {
        mistake: "Ignoring the 110% Safe Harbor threshold when AGI > $150k",
        fix: "Check last year's Form 1040 Line 11; above $150k AGI ($75k MFS), Safe Harbor is 110% of prior year tax.",
      },
    ],
    tableTitle: "Federal Form 1040-ES Quarterly Calendar",
    tableHeaders: ["Quarter", "Income Period Covered", "IRS Due Date"],
    tableRows: [
      ["Q1", "Jan 1 – Mar 31", "April 15"],
      ["Q2", "Apr 1 – May 31", "June 15"],
      ["Q3", "Jun 1 – Aug 31", "September 15"],
      ["Q4", "Sep 1 – Dec 31", "January 15 (next year)"],
    ],
    faqs: [
      {
        q: "What if I earn almost all my income in Q4 (e.g., a December stock sale)?",
        a: "File Form 2210 Schedule AI (Annualized Income Installment Method) so you aren't penalized for Q1–Q3.",
      },
      {
        q: "Is there a fee to pay quarterly taxes on IRS.gov?",
        a: "IRS Direct Pay from a checking/savings account is 100% free (credit cards charge ~1.8%–2% processing fees).",
      },
    ],
  },
  {
    slug: "llc-vs-scorp-tax-breakeven",
    title: "Single-Member LLC vs. S-Corp Election: Break-Even Income",
    subtitle: "At what freelance profit does electing S-Corp status actually save more in SE tax than it costs in payroll?",
    sourceTradition: "IRS.gov Form 2553 & Reasonable Compensation Rules",
    readTime: "6 min · visual + worked math",
    axiom:
      "An S-Corp only saves money once 15.3% self-employment tax savings on owner distributions exceed $2,500–$3,500 in payroll, CPA, and state fees.",
    diagramType: "index-fee-drag",
    regimeId: "range-mean-reversion",
    regimeLabel: "Compare W-2 vs 1099 Economics",
    deepAnalysis: [
      "A default Single-Member LLC is a 'disregarded entity' for federal taxes—all net profit is taxed identically to a Sole Proprietorship, paying 15.3% Self-Employment tax on every dollar. By filing Form 2553 to elect S-Corporation tax status, an owner splits business profit into two buckets: (1) a 'Reasonable W-2 Salary' (subject to 15.3% FICA) and (2) Owner Distributions (exempt from 15.3% SE tax).",
      "However, an S-Corp adds real overhead: running formal W-2 payroll ($600–$1,200/yr), filing a separate Form 1120-S corporate tax return ($1,000–$2,000/yr), potential state S-Corp franchise taxes (e.g., California's $800/yr minimum + 1.5% tax), and slightly lower QBI/Solo 401(k) room. Below ~$80,000–$100,000 of net profit, S-Corp paperwork often costs more than it saves.",
    ],
    workedExample: {
      title: "Worked Example: $140,000 Net Business Profit (S-Corp vs. Default LLC)",
      scenario:
        "A consultant earns $140,000 net profit and sets a documented Reasonable W-2 Salary of $75,000, taking $65,000 as S-Corp distributions.",
      steps: [
        "Default LLC: Pays ~15.3% SE tax on 92.35% of $140,000 ≈ $19,780 SE tax.",
        "S-Corp Election: Pays 15.3% FICA only on the $75,000 salary ($11,475) and $0 SE tax on the $65,000 distribution → saves ~$8,305 gross FICA.",
        "Subtract ~$2,500 payroll/1120-S CPA fees and slight QBI/401k differences → ~$4,500–$5,500 true net annual tax savings.",
      ],
      takeaway:
        "Wait until net profit reliably exceeds ~$85,000–$100,000/year before electing S-Corp status.",
    },
    rules: [
      {
        heading: "1. Pay a Defensible 'Reasonable Salary'",
        summary:
          "Paying yourself a $15,000 salary on $200,000 profit is an IRS audit magnet; document market salary data.",
      },
      {
        heading: "2. Factor in State-Level S-Corp Taxes",
        summary:
          "States like California, Illinois, and New York City impose extra entity-level taxes on S-Corps.",
      },
      {
        heading: "3. Watch the March 15 Form 2553 Deadline",
        summary:
          "To elect S-Corp status for the current calendar year, file Form 2553 within 2 months and 15 days (March 15).",
      },
    ],
    pitfalls: [
      {
        mistake: "Electing S-Corp status when your net profit is only $40,000",
        fix: "Stay a simple LLC/Sole Prop until net profit consistently clears ~$85k–$100k.",
      },
      {
        mistake: "Forgetting that an S-Corp lowers your Section 199A QBI & Solo 401(k) base",
        fix: "Run the combined FICA + QBI + CPA fee math with a CPA before filing Form 2553.",
      },
      {
        mistake: "Taking distributions without running W-2 payroll all year",
        fix: "Use automated payroll software (Gusto/ADP) to issue regular W-2 paychecks.",
      },
    ],
    tableTitle: "Default LLC vs. S-Corp Election by Net Profit",
    tableHeaders: ["Net Profit", "Recommended Structure", "Why"],
    tableRows: [
      ["Under $75,000", "Default LLC / Sole Prop", "Payroll & 1120-S fees eat FICA savings"],
      ["$85,000 – $110,000", "Break-Even Zone", "Depends on state taxes & CPA fees"],
      ["$120,000+", "Often S-Corp Wins", "Significant net FICA savings after overhead"],
    ],
    faqs: [
      {
        q: "Does an S-Corp give me better legal liability protection than a standard LLC?",
        a: "No—an LLC already provides liability protection; S-Corp is purely a tax classification, not a separate legal shield.",
      },
      {
        q: "Can I revoke an S-Corp election later if my income drops?",
        a: "Yes, though you generally cannot re-elect S-Corp status for 5 years once revoked.",
      },
    ],
  },
  {
    slug: "section-199a-qbi-deduction",
    title: "Section 199A (QBI) 20% Pass-Through Deduction Explained",
    subtitle: "How freelancers, LLCs, and S-Corp owners deduct up to 20% of qualified business profit.",
    sourceTradition: "IRS.gov Form 8995 & Section 199A Rules",
    readTime: "5 min · visual + worked math",
    axiom:
      "Under Section 199A, eligible pass-through business owners can deduct up to 20% of Qualified Business Income—even when taking the Standard Deduction.",
    diagramType: "capital-ladder",
    regimeId: "range-mean-reversion",
    regimeLabel: "Compare W-2 vs 1099 Economics",
    deepAnalysis: [
      "Enacted to give small business owners tax parity with corporate tax cuts, Section 199A lets Sole Proprietors, LLCs, Partnerships, and S-Corp owners deduct up to 20% of their Qualified Business Income (QBI) on Form 8995. Crucially, this is NOT an itemized deduction—you get it alongside the Standard Deduction.",
      "For Specified Service Trades or Businesses (SSTBs—such as doctors, lawyers, consultants, financial advisors, and creatives), the 20% deduction begins phasing out once taxable income crosses ~$197k (Single) or ~$394k (Married Filing Jointly). Keeping taxable income below that threshold via Solo 401(k) contributions can preserve the full 20% QBI deduction.",
    ],
    workedExample: {
      title: "Worked Example: $90,000 Net Freelance Profit (Form 8995)",
      scenario:
        "A single 1099 software consultant earns $90,000 net profit, deducts $6,359 half-SE-tax and $15,000 Solo 401(k), leaving $68,641 QBI.",
      steps: [
        "QBI Base = Net Profit ($90,000) − half SE tax ($6,359) − Solo 401(k) ($15,000) = $68,641.",
        "20% QBI Deduction = 20% × $68,641 = $13,728 federal income-tax deduction.",
        "In the 22% marginal bracket, that single line on Form 8995 saves $3,020 in federal income tax.",
      ],
      takeaway:
        "Remember QBI reduces federal income tax (not 15.3% self-employment tax), and S-Corp W-2 wages do not count as QBI.",
    },
    rules: [
      {
        heading: "1. Watch the SSTB Income Phase-Out Threshold",
        summary:
          "Use Traditional Solo 401(k) or HSA contributions to stay below the SSTB phase-out cliff.",
      },
      {
        heading: "2. Know That S-Corp W-2 Salary Is Excluded From QBI",
        summary:
          "In an S-Corp, only the remaining profit above your W-2 salary qualifies for the 20% QBI deduction.",
      },
      {
        heading: "3. Check Rental Real Estate Safe Harbor (250 Hours)",
        summary:
          "Landlords meeting IRS Notice 2019-07 recordkeeping rules can often claim 20% QBI on net rental income.",
      },
    ],
    pitfalls: [
      {
        mistake: "Thinking QBI reduces 15.3% Self-Employment tax",
        fix: "Section 199A reduces federal INCOME tax only.",
      },
      {
        mistake: "Forgetting to subtract half SE tax and Solo 401(k) before multiplying by 20%",
        fix: "IRS Form 8995 requires subtracting retirement/SE adjustments from Schedule C profit first.",
      },
      {
        mistake: "Missing QBI completely on self-prepared tax returns",
        fix: "Verify Form 8995 appears on your Form 1040 Line 13 before e-filing.",
      },
    ],
    tableTitle: "Section 199A QBI Quick Reference (IRS.gov)",
    tableHeaders: ["Entity / Income", "Counts as QBI?", "Deduction Rate"],
    tableRows: [
      ["Schedule C / Single-Member LLC Profit", "Yes (net of SE/401k)", "Up to 20%"],
      ["S-Corp Distribution Profit", "Yes", "Up to 20%"],
      ["S-Corp Owner W-2 Salary", "No", "0%"],
    ],
    faqs: [
      {
        q: "Do W-2 employees get the 20% QBI deduction?",
        a: "No—W-2 wages are ineligible; only pass-through business, freelance, and qualifying REIT/PTP dividends qualify.",
      },
      {
        q: "Does QBI apply if I take the Standard Deduction?",
        a: "Yes—Section 199A is claimed on top of the Standard Deduction.",
      },
    ],
  },
  {
    slug: "rsus-explained-22-percent-withholding-trap",
    title: "RSUs Explained: The 22% Supplemental Withholding Trap",
    subtitle: "Why vested Restricted Stock Units trigger surprise April tax bills—and the 'Sell-to-Diversify' rule.",
    sourceTradition: "IRS.gov Publication 15 · Supplemental Wages",
    readTime: "6 min · visual + worked math",
    axiom:
      "At vest, RSUs are taxed as ordinary W-2 cash—so ask yourself: if someone handed you $60,000 cash today, would you buy 100% of your employer's stock?",
    diagramType: "w2-anatomy",
    regimeId: "momentum-breakout-2023",
    regimeLabel: "Model RSU Gap in RSU Tax Estimator",
    deepAnalysis: [
      "Restricted Stock Units (RSUs) are taxed as ordinary W-2 income on the exact day they vest—based on the market value of the shares delivered. Most employers sell a portion of shares automatically ('sell-to-cover') to satisfy tax withholding. The trap is that IRS Publication 15 allows employers to withhold a flat 22% federal rate on supplemental wages under $1,000,000.",
      "If your combined household income puts you in the 32% or 35% federal bracket, a 22% withholding leaves a 10%–13% federal tax shortfall due next April. Meanwhile, holding vested company stock concentrates both your paycheck and your net worth in the exact same company.",
    ],
    workedExample: {
      title: "Worked Example: $60,000 RSU Vest in the 32% Federal + 9.3% State Bracket",
      scenario:
        "You vest $60,000 in RSUs (under $1M supplemental cap) while your marginal federal rate is 32% and state rate is 9.3%.",
      steps: [
        "Employer sell-to-cover withholds only 22% federal ($13,200) + state + Medicare/FICA.",
        "Actual federal tax owed on $60,000 at 32% = $19,200 → leaving a -$6,000 April federal shortfall.",
        "Selling vested shares immediately at vest (for ~$0 capital gain), setting aside $6,000 in T-Bills for April, and investing the rest in a broad index ETF eliminates both tax shock and single-stock risk.",
      ],
      takeaway:
        "Treat every RSU vest like a cash bonus: cover the 22%→32%+ tax gap immediately and diversify.",
    },
    rules: [
      {
        heading: "1. Calculate Your Marginal Shortfall on Every Vest Date",
        summary:
          "Use our RSU 22% Withholding Gap Estimator to set aside the difference or raise W-4 Step 4(c).",
      },
      {
        heading: "2. Remember RSUs Reset Cost Basis at Vest",
        summary:
          "Selling on vest day triggers ~$0 extra capital gain—holding past vest exposes you to wash sales or downside loss.",
      },
      {
        heading: "3. Watch Form 1099-B Cost Basis Reporting",
        summary:
          "Verify Box 1e on Form 1099-B includes the vest-date value already taxed on your W-2 so you aren't double-taxed.",
      },
    ],
    pitfalls: [
      {
        mistake: "Assuming 'sell-to-cover' paid 100% of your RSU tax bill",
        fix: "Flat 22% withholding is almost always short if your marginal bracket is 24%–37%.",
      },
      {
        mistake: "Holding 100% of vested RSUs for '1 year for lower taxes'",
        fix: "You ALREADY paid ordinary income tax at vest—waiting 1 year only affects gains/losses AFTER vest.",
      },
      {
        mistake: "Paying double tax on Form 1099-B when Box 1e reports $0 basis",
        fix: "Adjust cost basis on Form 8949 using your broker's Supplemental Stock Plan statement.",
      },
    ],
    tableTitle: "RSU Federal Withholding vs. Actual Bracket",
    tableHeaders: ["Your Marginal Bracket", "Employer Withholds", "April Shortfall per $50k Vest"],
    tableRows: [
      ["22%", "22%", "$0"],
      ["24%", "22%", "$1,000 owed"],
      ["32%", "22%", "$5,000 owed"],
      ["35%", "22%", "$6,500 owed"],
    ],
    faqs: [
      {
        q: "Can I ask my employer to withhold more than 22% on RSUs?",
        a: "Some tech employers allow raising supplemental withholding to 32%–37% in your equity portal; otherwise adjust Form W-4 Step 4(c) or pay 1040-ES.",
      },
      {
        q: "Do unvested RSUs trigger any tax?",
        a: "No—RSUs are only taxed when they vest and settle.",
      },
    ],
  },
  {
    slug: "isos-and-amt-tax-trap",
    title: "ISOs (Incentive Stock Options) & The AMT Tax Trap",
    subtitle: "How exercising startup ISOs without a plan can trigger a massive Alternative Minimum Tax bill on paper gains.",
    sourceTradition: "IRS.gov Form 6251 & Section 422 Rules",
    readTime: "6 min · visual + worked math",
    axiom:
      "Exercising ISOs creates zero regular tax—but the bargain element counts as income under the Alternative Minimum Tax (AMT).",
    diagramType: "options-payoff",
    regimeId: "tech-bubble-2000",
    regimeLabel: "Study Boom-Bust Concentration Risk",
    deepAnalysis: [
      "Incentive Stock Options (ISOs) allow startup and public-company employees to buy shares at a locked strike price. If you hold the shares > 2 years from grant AND > 1 year from exercise (a Qualifying Disposition), the entire gain above your strike price is taxed at favorable long-term capital gains rates.",
      "The catch is the Alternative Minimum Tax (Form 6251). When you exercise ISOs and hold the shares past December 31, the 'bargain element' (Fair Market Value minus Strike Price) is added to your AMT income. In a private startup or volatile tech stock, employees have famously owed $100,000+ in real cash AMT on illiquid paper stock that later dropped 80%.",
    ],
    workedExample: {
      title: "Worked Example: Exercising 10,000 ISOs ($2 Strike, $22 FMV)",
      scenario:
        "You exercise 10,000 ISOs at a $2 strike when the 409A/market value is $22/share and hold past Dec 31.",
      steps: [
        "Cash needed to exercise = 10,000 × $2 = $20,000.",
        "Bargain Element = 10,000 × ($22 − $2) = $200,000 added to your AMT income on Form 6251.",
        "At the 28% AMT rate (above exemption), you could owe ~$45,000+ in cash tax next April—even though you haven't sold a single share!",
      ],
      takeaway:
        "Never exercise large ISO blocks without running an AMT projection—or exercise early when 409A FMV is close to your strike price.",
    },
    rules: [
      {
        heading: "1. Exercise Up to Your Annual AMT Cushion Only",
        summary:
          "Model Form 6251 each fall so you stay just below the AMT crossover point.",
      },
      {
        heading: "2. Watch the Dec 31 Calendar (Disqualifying Same-Year Sale)",
        summary:
          "Selling ISO shares in the same calendar year you exercised eliminates the AMT adjustment (taxed as ordinary income on the actual sale).",
      },
      {
        heading: "3. Track AMT Credit Carryforwards (Form 8801)",
        summary:
          "AMT paid on ISOs generates an AMT credit you can reclaim in future non-AMT years.",
      },
    ],
    pitfalls: [
      {
        mistake: "Exercising $300k of bargain-element ISOs in December without checking AMT",
        fix: "Wait until January so you have a full 15 months before taxes are due—and can sell if the stock drops.",
      },
      {
        mistake: "Forgetting the 90-day post-termination exercise window when leaving a job",
        fix: "Most ISOs expire 90 days after leaving your employer unless exercised or converted.",
      },
      {
        mistake: "Missing Form 3921 from your employer at tax time",
        fix: "Save every Form 3921—it contains the exact grant/exercise dates and FMV needed for Form 6251.",
      },
    ],
    tableTitle: "ISO Exercise vs. NSO Exercise Comparison",
    tableHeaders: ["Feature", "ISOs (Incentive)", "NSOs (Non-Qualified)"],
    tableRows: [
      ["Regular Tax at Exercise", "$0 (if held)", "Ordinary income + FICA on spread"],
      ["Triggers AMT (Form 6251)?", "Yes (on bargain element)", "No"],
      ["Qualifying Long-Term Cap Gain", "2 yrs grant + 1 yr exercise", "1 yr after exercise"],
    ],
    faqs: [
      {
        q: "What is a Section 83(b) election on early-exercised ISOs?",
        a: "If your plan allows early exercise of unvested options, filing an 83(b) within 30 days locks in the low spread today—always verify with a CPA.",
      },
      {
        q: "Where is ISO exercise data reported?",
        a: "On IRS Form 3921, issued by your employer by January 31 following exercise.",
      },
    ],
  },
  {
    slug: "espp-15-percent-discount-lookback",
    title: "ESPP (Employee Stock Purchase Plan): 15% Discount & Lookback Math",
    subtitle: "Why an immediate-sell ESPP with a lookback delivers an unbeatable, low-risk annualized return.",
    sourceTradition: "IRS.gov Section 423 Employee Stock Purchase Plans",
    readTime: "5 min · visual + worked math",
    axiom:
      "A 15% ESPP discount on a 6-month payroll contribution equals an immediate +17.6% gain—and far more with a lookback.",
    diagramType: "asymmetry",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Practice Disciplined Exit Execution",
    deepAnalysis: [
      "A Section 423 Employee Stock Purchase Plan (ESPP) lets employees deduct 1%–15% of after-tax pay over a 6-month offering period to buy company stock at up to a 15% discount. The superpower is a 'Lookback' provision: the 15% discount applies to the LOWER of the stock price at the start OR end of the 6-month period.",
      "Many employees skip their ESPP because they don't want more company stock risk—missing one of the highest-return perks in corporate compensation. If your plan has no mandatory holding period, enrolling at the max and selling immediately on purchase day captures the 17.6%+ risk-free discount in cash, which you can move straight into your diversified index portfolio.",
    ],
    workedExample: {
      title: "Worked Example: 15% Discount + Lookback Over 6 Months",
      scenario:
        "You contribute $5,000 over 6 months. Start-of-period stock price = $100; end-of-period price = $120.",
      steps: [
        "With Lookback, your 15% discount applies to the lower $100 price → Purchase price = $85.00/share.",
        "Your $5,000 buys 58.82 shares, immediately worth 58.82 × $120 = $7,058.",
        "Selling immediately locks in +$2,058 profit (+41.2% return in 6 months, taxed as ordinary W-2 income with zero single-stock holding risk).",
      ],
      takeaway:
        "Max out any 15% discount ESPP if cash flow allows—and sell immediately on purchase day to diversify.",
    },
    rules: [
      {
        heading: "1. Check Whether Your Plan Has a Mandatory Holding Period",
        summary:
          "Plans with zero holding lock let you sell on purchase day for near-guaranteed profit.",
      },
      {
        heading: "2. Know the $25,000 Annual IRS Section 423 Cap",
        summary:
          "Total undiscounted FMV of stock purchased in an ESPP cannot exceed $25,000 per calendar year.",
      },
      {
        heading: "3. Adjust Form 8949 Basis on Disqualifying Dispositions",
        summary:
          "The discount taxed on your W-2 must be added to your 1099-B basis so you don't pay tax twice.",
      },
    ],
    pitfalls: [
      {
        mistake: "Holding ESPP shares for 2 years just for 'Qualifying Disposition' tax treatment while the stock drops 40%",
        fix: "Don't let the tax tail wag the investment dog—capturing a guaranteed 17.6%+ and diversifying beats concentrated stock risk.",
      },
      {
        mistake: "Skipping ESPP while sitting on cash in a 4.5% savings account",
        fix: "Even at minimum 15% discount (zero price rise), 17.6% over an average 3-month cash hold is >70% annualized.",
      },
      {
        mistake: "Ignoring trading blackout windows",
        fix: "If you are subject to insider blackouts, check if your broker supports an automatic 10b5-1 ESPP sale.",
      },
    ],
    tableTitle: "ESPP Immediate-Sell Return Math (15% Discount)",
    tableHeaders: ["6-Month Stock Move", "Purchase Price (Lookback)", "Immediate Profit on Cash"],
    tableRows: [
      ["Flat ($100 → $100)", "$85.00", "+17.6%"],
      ["Down 20% ($100 → $80)", "$68.00", "+17.6%"],
      ["Up 20% ($100 → $120)", "$85.00", "+41.2%"],
    ],
    faqs: [
      {
        q: "How is an immediate ESPP sale taxed?",
        a: "The spread between your discounted purchase price and purchase-day market value is taxed as ordinary income on your W-2 (typically with no FICA tax under Section 423).",
      },
      {
        q: "What if the stock falls during the 6-month offering period?",
        a: "You still get 15% off the lower ending price—so an immediate sale still locks in +17.6% gross profit.",
      },
    ],
  },
  {
    slug: "implied-volatility-and-iv-crush",
    title: "Implied Volatility (IV) & IV Crush Explained",
    subtitle: "Why option buyers lose money after earnings even when they guess the stock's direction right.",
    sourceTradition: "Black-Scholes Pricing & Volatility Risk Premium",
    readTime: "6 min · visual + worked math",
    axiom:
      "Buying options before earnings requires beating BOTH the direction AND the implied move already priced into the premium.",
    diagramType: "options-payoff",
    regimeId: "high-beta-boom-bust-2021",
    regimeLabel: "Observe High-Beta Volatility Cycles",
    deepAnalysis: [
      "Every option's price has two components: Intrinsic Value (how much it is in-the-money right now) and Extrinsic Value (time + Implied Volatility). Implied Volatility (IV) reflects the market's consensus forecast of how violently the stock might move before expiration. Right before quarterly earnings or FDA announcements, uncertainty spikes—driving IV to extreme levels and inflating option premiums.",
      "The morning after earnings are released, uncertainty vanishes instantly. Even if the stock jumps +4%, Implied Volatility can collapse from 95% down to 35% in one minute ('IV Crush'). Because Vega (sensitivity to volatility) drops out of the option price, out-of-the-money call buyers frequently watch their contracts lose 40%–70% of value despite being right on direction.",
    ],
    workedExample: {
      title: "Worked Example: Buying a $100 Call Before Earnings ($6.50 Cost)",
      scenario:
        "A stock trades at $100 before earnings. Options price in a ±8% move, pushing the 7-day $100 Call to $6.50 ($650) at 110% IV.",
      steps: [
        "Break-even price at expiration = $100 + $6.50 = $106.50 (+6.5% required just to break even).",
        "Earnings come out good and the stock opens +4.5% higher at $104.50—but IV crushes from 110% to 35%.",
        "With 4 days left, the $100 Call has $4.50 intrinsic + ~$0.40 extrinsic = $4.90 ($490) → a -$160 (-24.6%) LOSS despite guessing UP correctly!",
      ],
      takeaway:
        "Check IV Rank and the 'Expected Move' before buying any option—or use defined-risk vertical spreads to neutralize Vega crush.",
    },
    rules: [
      {
        heading: "1. Compare Option Cost Against the Implied Expected Move",
        summary:
          "Add the at-the-money Call + Put price to see the exact ±% swing the market already priced in.",
      },
      {
        heading: "2. Use Vertical Spreads During High IV",
        summary:
          "Buying one call and selling a higher-strike call offsets most IV Crush while capping risk.",
      },
      {
        heading: "3. Buy Time (45+ DTE) When Directional",
        summary:
          "Longer-dated options suffer far gentler daily Theta and post-event IV collapse than weekly contracts.",
      },
    ],
    pitfalls: [
      {
        mistake: "Buying cheap weekly out-of-the-money calls the afternoon before earnings",
        fix: "You are buying peak Vega and peak Theta at the exact worst statistical moment.",
      },
      {
        mistake: "Ignoring Vega when comparing two expirations",
        fix: "Short-dated options have explosive Gamma; longer-dated options have higher Vega.",
      },
      {
        mistake: "Selling naked straddles without capped risk",
        fix: "A +20% earnings gap can wipe out months of small option-selling credits in one morning.",
      },
    ],
    tableTitle: "Option Greeks & IV Crush Quick Reference",
    tableHeaders: ["Greek", "Measures", "Impact During IV Crush"],
    tableRows: [
      ["Delta", "Price move per $1 stock move", "Rises/falls with underlying"],
      ["Theta", "Daily time decay", "Erodes extrinsic value daily"],
      ["Vega", "Price change per 1% IV change", "Causes instant -30% to -70% crush post-event"],
    ],
    faqs: [
      {
        q: "Does IV Crush hurt option sellers?",
        a: "No—option sellers (covered calls, credit spreads) benefit when IV drops after an event, provided the stock stays within their range.",
      },
      {
        q: "What is IV Rank (IVR)?",
        a: "IV Rank shows where current Implied Volatility sits relative to its 52-week high and low (0% = lowest volatility of the year, 100% = highest).",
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
  "how-to-fill-out-form-w4": 2,
  "how-to-read-w2-box-by-box": 2,
  "form-1099-nec-vs-1099-k": 2,
  "how-to-read-401k-fee-disclosure": 2,
  "marginal-vs-effective-tax-rate": 2,
  "fica-taxes-explained": 2,
  "standard-deduction-vs-itemizing": 2,
  "backdoor-roth-ira-pro-rata-rule": 2,
  "hsa-stealth-retirement-account": 2,
  "hysa-vs-money-market-cd-tbills": 2,
  "us-dollar-waterfall": 2,
  "treasury-bills-state-tax-edge": 2,
  "how-to-read-medical-eob": 1,
  "credit-card-minimum-payment-warning": 1,
  "w2-vs-1099-contractor-breakeven": 2,
  "solo-401k-vs-sep-ira": 2,
  "quarterly-estimated-taxes-1040-es": 2,
  "llc-vs-scorp-tax-breakeven": 3,
  "section-199a-qbi-deduction": 3,
  "rsus-explained-22-percent-withholding-trap": 2,
  "espp-15-percent-discount-lookback": 2,
  "isos-and-amt-tax-trap": 3,
  "implied-volatility-and-iv-crush": 4,
  "how-to-read-mortgage-loan-estimate": 3,
  "how-to-read-closing-disclosure": 3,
  "how-to-read-brokerage-1099-b": 3,
  "how-capital-gains-tax-works": 3,
  "irs-30-day-wash-sale-rule": 3,
  "rent-vs-buy-5-percent-rule": 3,
  "how-to-remove-pmi-early": 3,
  "15-year-vs-30-year-mortgage": 3,
  "section-121-home-sale-exclusion": 3,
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

export const ACADEMIC_CITATIONS: Record<
  string,
  { authors: string; year: string; title: string; journal: string; finding: string }[]
> = {
  "day-trading-for-beginners": [
    {
      authors: "Barber, B. M., & Odean, T.",
      year: "2000",
      title: "Trading Is Hazardous to Your Wealth: The Common Stock Investment Performance of Individual Investors",
      journal: "The Journal of Finance, 55(2), 773–806",
      finding: "Across 66,465 households, the most active traders earned 11.4% annually vs. 17.9% market return due to overconfidence and transaction drag.",
    },
    {
      authors: "Barber, B. M., Lee, Y. T., Liu, Y. J., & Odean, T.",
      year: "2014",
      title: "The Cross-Section of Speculator Skill: Evidence from Day Trading",
      journal: "Journal of Financial Markets, 18, 1–24",
      finding: "Fewer than 3% of day traders consistently beat fees and earn predictable positive net returns over multiple years.",
    },
  ],
  "how-to-invest-in-sp500": [
    {
      authors: "Sharpe, W. F.",
      year: "1991",
      title: "The Arithmetic of Active Management",
      journal: "Financial Analysts Journal, 47(1), 7–9",
      finding: "Before costs, active and passive dollars earn the exact market return; after costs, the average active dollar mathematically underperforms.",
    },
    {
      authors: "Fama, E. F., & French, K. R.",
      year: "2010",
      title: "Luck versus Skill in the Cross-Section of Mutual Fund Returns",
      journal: "The Journal of Finance, 65(5), 1915–1947",
      finding: "Aggregate actively managed equity mutual funds trail passive market benchmarks by roughly the amount of their annual expense ratios.",
    },
  ],
  "risk-management-in-trading": [
    {
      authors: "Kelly, J. L.",
      year: "1956",
      title: "A New Interpretation of Information Rate",
      journal: "Bell System Technical Journal, 35(4), 917–926",
      finding: "Proved that maximizing the expected logarithm of wealth (geometric growth) requires capping bet size strictly below ruin thresholds.",
    },
    {
      authors: "Thorp, E. O.",
      year: "2006",
      title: "The Kelly Criterion in Blackjack, Sports Betting, and the Stock Market",
      journal: "Handbook of Asset and Liability Management, Vol. 1",
      finding: "Demonstrated why fractional Kelly (Half/Quarter Kelly) preserves ~75% of peak geometric growth while sharply reducing drawdown volatility.",
    },
  ],
  "asymmetry-of-drawdown": [
    {
      authors: "Kahneman, D., & Tversky, A.",
      year: "1979",
      title: "Prospect Theory: An Analysis of Decision under Risk",
      journal: "Econometrica, 47(2), 263–291",
      finding: "Established Loss Aversion: investors feel losses roughly twice as intensely as equivalent gains, driving disposition errors and stop-loss avoidance.",
    },
  ],
  "how-to-build-passive-income": [
    {
      authors: "Cooley, P. L., Hubbard, C. M., & Walz, D. T.",
      year: "1998",
      title: "Retirement Savings: Choosing a Withdrawal Rate That Is Sustainable (Trinity Study)",
      journal: "AAII Journal, 20(2), 16–21",
      finding: "Tested historical 30-year rolling withdrawal rates, anchoring the 4% initial inflation-adjusted withdrawal benchmark.",
    },
  ],
};

export function getCompendiumEntry(slug: string): CompendiumEntry | undefined {
  return COMPENDIUM_ENTRIES.find((e) => e.slug === slug);
}
