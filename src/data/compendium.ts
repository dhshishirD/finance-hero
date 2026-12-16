export type DiagramType = "drawdown" | "margin" | "asymmetry" | "compounding";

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
  rules: { heading: string; summary: string }[];
  tableTitle: string;
  tableHeaders: string[];
  tableRows: string[][];
}

export const COMPENDIUM_ENTRIES: CompendiumEntry[] = [
  {
    slug: "asymmetry-of-drawdown",
    title: "The Asymmetry of Drawdown",
    subtitle: "Why surviving a crash matters more than catching the top.",
    sourceTradition: "Benjamin Graham & Paul Tudor Jones · Risk Arithmetic",
    readTime: "3 min + visual",
    axiom: "Losses compound against you geometrically. A 50% drawdown demands a 100% return simply to return to zero.",
    diagramType: "drawdown",
    regimeId: "bear-capitulation-2008",
    regimeLabel: "Practice Surviving 2008 Credit Crisis",
    rules: [
      {
        heading: "1. Cap Every Trade at 1%–2% Equity Risk",
        summary:
          "If a single mistake can only cost 1% of capital, it takes 20 consecutive losses to suffer a 18% drawdown — leaving you mentally and financially intact.",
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
    tableTitle: "The Recovery Trap: Loss vs. Required Gain",
    tableHeaders: ["Portfolio Drawdown", "Remaining Capital", "Gain Required to Break Even"],
    tableRows: [
      ["-10%", "$90,000", "+11.1%"],
      ["-25%", "$75,000", "+33.3%"],
      ["-50%", "$50,000", "+100.0%"],
      ["-75%", "$25,000", "+300.0%"],
      ["-90%", "$10,000", "+900.0%"],
    ],
  },
  {
    slug: "margin-of-safety",
    title: "Margin of Safety",
    subtitle: "Paying 60 cents for a dollar of durable earning power.",
    sourceTradition: "Benjamin Graham · The Intelligent Investor",
    readTime: "3 min + visual",
    axiom: "The function of margin of safety is to render an accurate forecast of the future unnecessary.",
    diagramType: "margin",
    regimeId: "liquidity-shock-2020",
    regimeLabel: "Practice 2020 Shock & V-Recovery",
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
    tableTitle: "Discount Buffer vs. Downside Protection",
    tableHeaders: ["Entry Discount to Value", "If Value Falls 20%", "Outcome at Fair Value"],
    tableRows: [
      ["0% (Full Price)", "-20% Loss", "0% Return"],
      ["20% Discount", "Break-Even", "+25% Gain"],
      ["35% Discount", "+23% Gain", "+54% Gain"],
      ["50% Discount", "+60% Gain", "+100% Gain"],
    ],
  },
  {
    slug: "asymmetric-payoffs",
    title: "Asymmetric Payoffs & Expectancy",
    subtitle: "How great traders win even when they are wrong half the time.",
    sourceTradition: "Jesse Livermore & Market Wizards · Expectancy Math",
    readTime: "3 min + visual",
    axiom: "It is not whether you are right or wrong that matters, but how much you make when right versus how much you lose when wrong.",
    diagramType: "asymmetry",
    regimeId: "momentum-breakout-2023",
    regimeLabel: "Practice 2023–2024 Secular Breakout",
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
    tableTitle: "Minimum Win Rate Needed to Break Even",
    tableHeaders: ["Reward : Risk Ratio", "Break-Even Win Rate", "Net Expectancy at 45% Win Rate"],
    tableRows: [
      ["1 : 1", "50.0%", "-0.10 R (Losing)"],
      ["2 : 1", "33.3%", "+0.35 R (Profitable)"],
      ["3 : 1", "25.0%", "+0.80 R (Strong Edge)"],
      ["4 : 1", "20.0%", "+1.25 R (Institutional)"],
    ],
  },
  {
    slug: "eighth-wonder-compounding",
    title: "The Tipping Point of Compounding",
    subtitle: "Why 85% of wealth arrives in the final third of the timeline.",
    sourceTradition: "The Richest Man in Babylon & The Psychology of Money",
    readTime: "3 min + visual",
    axiom: "Good investing is not about earning the highest return in a single year; it is about earning steady returns for an uninterrupted decade.",
    diagramType: "compounding",
    regimeId: "range-mean-reversion",
    regimeLabel: "Practice Discipline in Range Markets",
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
    tableTitle: "$500/Month at 9% Annual Return Over Time",
    tableHeaders: ["Year", "Total Contributed", "Account Balance", "Share From Compounding"],
    tableRows: [
      ["Year 5", "$30,000", "$37,712", "20.4%"],
      ["Year 10", "$60,000", "$96,757", "38.0%"],
      ["Year 20", "$120,000", "$333,943", "64.1%"],
      ["Year 30", "$180,000", "$915,372", "80.3%"],
    ],
  },
];

export function getCompendiumEntry(slug: string): CompendiumEntry | undefined {
  return COMPENDIUM_ENTRIES.find((e) => e.slug === slug);
}
