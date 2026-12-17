export interface ToolGuideSpec {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  formulaTitle: string;
  formulaText: string;
  faqs: { q: string; a: string }[];
  relatedLearnSlug: string;
  relatedLearnLabel: string;
}

export const TOOL_GUIDES: ToolGuideSpec[] = [
  {
    slug: "compound-interest-calculator",
    title: "Compound Interest Calculator",
    metaTitle: "Compound Interest Calculator (Inflation-Adjusted) — Finance Hero",
    metaDescription:
      "Calculate nominal vs. inflation-adjusted compound interest with monthly contributions and a full year-by-year wealth schedule.",
    eyebrow: "Compounding Engine",
    headline: "Compound Interest & Real Purchasing Power Calculator",
    intro:
      "Most calculators only show inflated future dollars. Model both nominal growth and real inflation-adjusted purchasing power across 3 to 45 years.",
    formulaTitle: "Monthly Compounding Formula",
    formulaText: "FV = P(1 + r/12)^(12t) + PMT × [((1 + r/12)^(12t) − 1) / (r/12)]",
    faqs: [
      {
        q: "Why does inflation-adjusted return matter?",
        a: "At 2.5%–3% annual inflation, $1,000,000 in 30 years buys roughly what $450,000 buys today. Planning in real dollars prevents under-saving.",
      },
      {
        q: "How does compounding frequency affect returns?",
        a: "Monthly compounding earns slightly more than annual compounding because each month's return begins earning interest immediately.",
      },
    ],
    relatedLearnSlug: "eighth-wonder-compounding",
    relatedLearnLabel: "Read: The Tipping Point of Compounding",
  },
  {
    slug: "retirement-calculator",
    title: "Retirement, 401(k) & Roth IRA Planner",
    metaTitle: "Retirement, 401(k) & Roth IRA Calculator — Finance Hero",
    metaDescription:
      "Project your 401(k) and Roth IRA nest egg with employer matching, inflation adjustment, and 4% safe monthly retirement income.",
    eyebrow: "Retirement Planner",
    headline: "Retirement, 401(k) & Roth IRA Calculator",
    intro:
      "Project your retirement balance with employer matching and see your estimated 4% safe monthly withdrawal in today's purchasing power.",
    formulaTitle: "4% Safe Withdrawal Benchmark",
    formulaText: "Annual Safe Income (Today's $) = Inflation-Adjusted Nest Egg × 0.04",
    faqs: [
      {
        q: "What is the 4% rule in retirement planning?",
        a: "Derived from the Trinity Study, withdrawing 4% of your initial portfolio (adjusted for inflation) has historically sustained a balanced portfolio for 30+ years.",
      },
      {
        q: "Should I count my employer 401(k) match?",
        a: "Yes—an employer match is an immediate 100% return on matched dollars and compounds alongside your own contributions.",
      },
    ],
    relatedLearnSlug: "how-to-start-investing",
    relatedLearnLabel: "Read: How to Start Investing From Zero",
  },
  {
    slug: "rmd-calculator",
    title: "Required Minimum Distribution (RMD) Calculator",
    metaTitle: "IRA & 401(k) RMD Calculator (IRS Uniform Table) — Finance Hero",
    metaDescription:
      "Calculate your exact Required Minimum Distribution (RMD) using the IRS Uniform Lifetime Table for ages 73 to 95, plus a 5-year projection.",
    eyebrow: "IRS Distribution Tool",
    headline: "Required Minimum Distribution (RMD) Calculator",
    intro:
      "Under SECURE 2.0, Required Minimum Distributions begin at age 73 for Traditional IRAs and 401(k)s. Compute your exact annual and monthly requirement.",
    formulaTitle: "IRS RMD Formula",
    formulaText: "Annual RMD = Prior Year-End Account Balance ÷ IRS Uniform Lifetime Factor",
    faqs: [
      {
        q: "At what age do RMDs start under current US law?",
        a: "Under the SECURE 2.0 Act, RMDs begin at age 73 (increasing to age 75 in 2033 for those born in 1960 or later).",
      },
      {
        q: "Do Roth IRAs have Required Minimum Distributions?",
        a: "No. Original Roth IRA owners are exempt from RMDs during their lifetime.",
      },
    ],
    relatedLearnSlug: "how-to-build-passive-income",
    relatedLearnLabel: "Read: How to Build Passive Income",
  },
  {
    slug: "dividend-calculator",
    title: "Dividend & Yield-on-Cost Calculator",
    metaTitle: "Dividend & DRIP Yield-on-Cost Calculator — Finance Hero",
    metaDescription:
      "Forecast annual and monthly dividend income, DRIP reinvestment compounding, and Yield-on-Cost over 1 to 30+ years.",
    eyebrow: "Passive Cash-Flow Tool",
    headline: "Dividend, DRIP & Yield-on-Cost Calculator",
    intro:
      "Model how dividend growth and automatic reinvestment (DRIP) compound your annual passive income and Yield-on-Cost over time.",
    formulaTitle: "Yield-on-Cost Formula",
    formulaText: "Yield on Cost (%) = (Current Annual Dividend Income ÷ Total Cost Basis) × 100",
    faqs: [
      {
        q: "What is DRIP in dividend investing?",
        a: "Dividend Reinvestment Plan (DRIP) automatically uses cash dividends to purchase additional shares, compounding future payouts.",
      },
      {
        q: "Is a higher starting dividend yield always better?",
        a: "Not necessarily. Ultra-high yields (8%–12%+) can signal financial distress; sustainable 2.5%–4.5% dividend growers often deliver higher total returns.",
      },
    ],
    relatedLearnSlug: "how-to-invest-in-stocks",
    relatedLearnLabel: "Read: How to Invest in Stocks",
  },
  {
    slug: "position-size-calculator",
    title: "Position Size & R-Multiple Calculator",
    metaTitle: "Trading Position Size & R-Multiple Calculator — Finance Hero",
    metaDescription:
      "Compute exact share count from account equity, risk percentage, entry price, and stop-loss, plus 1R, 2R, and 3R profit targets.",
    eyebrow: "Risk Architecture",
    headline: "Position Size & R-Multiple Calculator",
    intro:
      "Never guess your share count. Fix your maximum dollar risk before entering any trade and calculate exact 1R, 2R, and 3R targets.",
    formulaTitle: "Institutional Position Sizing Formula",
    formulaText: "Shares = (Account Equity × Risk %) ÷ |Entry Price − Stop-Loss Price|",
    faqs: [
      {
        q: "What percentage of my account should I risk per trade?",
        a: "Most disciplined traders risk 0.5% to 1.0% per trade so a 10-trade losing streak causes less than a 10% drawdown.",
      },
      {
        q: "What is an R-multiple?",
        a: "1R is your initial dollar risk. A trade targeting 3× your stop distance aims for +3R.",
      },
    ],
    relatedLearnSlug: "risk-management-in-trading",
    relatedLearnLabel: "Read: Risk Management Playbook",
  },
  {
    slug: "social-security-calculator",
    title: "Social Security Breakeven Calculator",
    metaTitle: "Social Security Retirement Calculator (Age 62 vs 67 vs 70) — Finance Hero",
    metaDescription:
      "Compare claiming Social Security early at 62, at Full Retirement Age 67, or delaying until 70 (+24% credit) across your expected lifespan.",
    eyebrow: "Retirement Income Timing",
    headline: "Social Security Claiming & Breakeven Calculator",
    intro:
      "Claiming at 62 permanently reduces your monthly check by ~30%, while delaying to 70 adds +24%. Compare lifetime payouts across your horizon.",
    formulaTitle: "Delayed Retirement Credit Rule",
    formulaText: "Age 70 Benefit = Full Retirement Benefit (Age 67) × (1 + 0.08 × 3 years)",
    faqs: [
      {
        q: "What is the breakeven age between claiming at 62 vs. 70?",
        a: "Typically around age 80–82: if you live past age 82, delaying to age 70 usually produces higher cumulative lifetime benefits.",
      },
      {
        q: "Does Social Security adjust for inflation?",
        a: "Yes—annual Cost-of-Living Adjustments (COLA) apply to your higher delayed base, compounding the advantage of waiting.",
      },
    ],
    relatedLearnSlug: "how-to-build-passive-income",
    relatedLearnLabel: "Read: Passive Income Capital Math",
  },
  {
    slug: "roth-vs-traditional-ira-calculator",
    title: "Roth vs. Traditional IRA Calculator",
    metaTitle: "Roth vs. Traditional IRA After-Tax Calculator — Finance Hero",
    metaDescription:
      "Compare equal pre-tax budget contributions in a Roth IRA vs. Traditional IRA based on your current and expected retirement tax brackets.",
    eyebrow: "Tax-Bracket Optimization",
    headline: "Roth vs. Traditional IRA After-Tax Calculator",
    intro:
      "If your tax rate in retirement is lower than today, Traditional wins. If your tax rate is higher (or equal with tax-free flexibility), Roth wins.",
    formulaTitle: "After-Tax Equivalence",
    formulaText: "Roth Net = [Budget × (1 − t_now)] × FV_factor  |  Trad Net = [Budget × FV_factor] × (1 − t_retire)",
    faqs: [
      {
        q: "Why do both accounts tie if tax rates never change?",
        a: "By the commutative property of multiplication, taxing before compounding equals taxing after compounding if rates are identical.",
      },
      {
        q: "What extra edge does a Roth IRA have beyond tax rates?",
        a: "Roth IRAs have zero Required Minimum Distributions (RMDs) during your lifetime and allow penalty-free withdrawal of original contributions.",
      },
    ],
    relatedLearnSlug: "how-to-start-investing",
    relatedLearnLabel: "Read: 4-Stage Capital Allocation Ladder",
  },
  {
    slug: "debt-vs-invest-calculator",
    title: "Pay Debt vs. Invest Calculator",
    metaTitle: "Pay Off Debt vs. Invest Calculator — Finance Hero",
    metaDescription:
      "Compare guaranteed tax-free debt interest savings against expected after-tax market returns over your timeline.",
    eyebrow: "US Order of Operations",
    headline: "Pay Debt vs. Invest Calculator",
    intro:
      "Paying off a 9% loan is a guaranteed 9% tax-free return. Compare your exact loan APR against after-tax investment returns.",
    formulaTitle: "Equivalence Rule",
    formulaText: "Pay Debt First if Loan APR > Expected Return × (1 − Tax Drag)",
    faqs: [
      {
        q: "When should I always pay debt before investing?",
        a: "High-interest credit cards or personal loans above 7%–8% APR almost always beat risk-adjusted market returns, except for capturing a 100% 401(k) employer match first.",
      },
      {
        q: "What about a 3.5% fixed mortgage?",
        a: "Low fixed-rate debt below 4%–5% often loses to long-term diversified index compounding, though extra principal payments offer peace of mind.",
      },
    ],
    relatedLearnSlug: "us-dollar-waterfall",
    relatedLearnLabel: "Read: The US Dollar Waterfall",
  },
  {
    slug: "fee-killer-calculator",
    title: "1% Advisor & Expense Ratio Fee Killer",
    metaTitle: "Expense Ratio & 1% Advisor Fee Calculator — Finance Hero",
    metaDescription:
      "Calculate how a 1% advisory fee or high mutual fund expense ratio compounds into hundreds of thousands of dollars lost over 30 years.",
    eyebrow: "Cost of Ignorance",
    headline: "1% Advisor & Expense Ratio Fee Killer",
    intro:
      "A 1% annual fee sounds small, but over 30 years it compounds against you—silently consuming roughly a quarter of your ending wealth.",
    formulaTitle: "Net Compounding Rate",
    formulaText: "Net Annual Return = Gross Market Return − (Advisor Fee + Fund Expense Ratio)",
    faqs: [
      {
        q: "How much does a 1% fee cost on a $100,000 portfolio over 30 years?",
        a: "At 8.5% gross return with $500/month added, a 1.25% fee vs. a 0.03% index ETF costs over $400,000 in ending wealth.",
      },
      {
        q: "What is a fair expense ratio for a core US index ETF?",
        a: "Major broad-market US ETFs charge 0.03% to 0.05% annually ($3 to $5 per $10,000 invested).",
      },
    ],
    relatedLearnSlug: "how-to-invest-in-sp500",
    relatedLearnLabel: "Read: How to Invest in the S&P 500",
  },
  {
    slug: "paycheck-calculator",
    title: "US Paycheck & W-4 Take-Home Estimator",
    metaTitle: "US Paycheck & W-4 Take-Home Calculator — Finance Hero",
    metaDescription:
      "Estimate your US take-home paycheck after pre-tax 401(k), HSA, FICA payroll taxes (6.2% + 1.45%), progressive federal brackets, and state tax.",
    eyebrow: "Official Document Companion",
    headline: "US Paycheck & W-4 Take-Home Estimator",
    intro:
      "See how pre-tax 401(k) and HSA deductions shrink your taxable wages while FICA and progressive federal brackets determine your net direct deposit.",
    formulaTitle: "Net Paycheck Formula",
    formulaText: "Net Pay = Gross − Pre-Tax (401k/HSA) − FICA (7.65%) − Federal Tax − State Tax",
    faqs: [
      {
        q: "Does contributing to a Traditional 401(k) reduce FICA taxes?",
        a: "No—Traditional 401(k) contributions reduce federal/state income tax, while Section 125 payroll HSA and health premiums reduce both income tax and FICA.",
      },
      {
        q: "Why is my effective federal tax rate lower than my tax bracket?",
        a: "Because of the standard deduction and progressive brackets—only dollars above each bracket threshold are taxed at the higher rate.",
      },
    ],
    relatedLearnSlug: "how-to-read-us-paystub",
    relatedLearnLabel: "Read: How to Read a US Paystub Line-by-Line",
  },
  {
    slug: "tax-bracket-calculator",
    title: "Marginal vs. Effective Tax Bracket Visualizer",
    metaTitle: "US Federal Tax Bracket Calculator (Marginal vs Effective) — Finance Hero",
    metaDescription:
      "Calculate your exact US federal tax by bracket after the standard deduction and 401(k) contributions, comparing marginal vs. effective tax rates.",
    eyebrow: "US Tax Math",
    headline: "Marginal vs. Effective Tax Bracket Visualizer",
    intro:
      "Entering a higher tax bracket never lowers your take-home pay. See the exact dollars taxed in each progressive slice.",
    formulaTitle: "Effective Tax Rate Formula",
    formulaText: "Effective Rate (%) = Total Federal Tax ÷ Total Gross Income × 100",
    faqs: [
      {
        q: "Does moving into the 24% bracket mean all my income is taxed at 24%?",
        a: "No—only the taxable dollars above the 24% threshold are taxed at 24%. Lower slices remain taxed at 10%, 12%, and 22%.",
      },
      {
        q: "How do I drop my taxable income into a lower bracket?",
        a: "Traditional 401(k) and HSA contributions subtract dollar-for-dollar from your top marginal bracket.",
      },
    ],
    relatedLearnSlug: "marginal-vs-effective-tax-rate",
    relatedLearnLabel: "Read: Marginal vs. Effective Tax Rate",
  },
  {
    slug: "sequence-risk-calculator",
    title: "Monte Carlo & Sequence-of-Returns Simulator",
    metaTitle: "Monte Carlo Retirement & Sequence of Returns Simulator — Finance Hero",
    metaDescription:
      "Run 500 stochastic market simulations with volatility, inflation, and early-crash vs. late-crash sequence-of-returns stress testing.",
    eyebrow: "Stochastic Retirement Lab",
    headline: "Monte Carlo & Sequence-of-Returns Risk Simulator",
    intro:
      "Average returns hide the danger of retiring right before a bear market. Run 500 randomized volatility paths to test your portfolio survival probability.",
    formulaTitle: "Geometric Stochastic Process",
    formulaText: "B(t) = max(0, B(t−1) × (1 + μ + σZ) − W₀ × (1 + i)^(t−1))",
    faqs: [
      {
        q: "Why does Sequence of Returns Risk matter most in the first 5 years of retirement?",
        a: "Selling shares to fund living expenses during an early 25% crash permanently depletes your share count, leaving too little capital to recover when markets rebound.",
      },
      {
        q: "What is the Trinity Study safe withdrawal benchmark?",
        a: "Cooley, Hubbard & Walz (1998) showed a 4% initial inflation-adjusted withdrawal survived 95%+ of historical 30-year rolling periods on a balanced stock/bond portfolio.",
      },
    ],
    relatedLearnSlug: "how-to-build-passive-income",
    relatedLearnLabel: "Read: Passive Income Capital Math",
  },
  {
    slug: "kelly-criterion-calculator",
    title: "Kelly Criterion & Geometric Growth Lab",
    metaTitle: "Kelly Criterion Position Sizing & Geometric Growth Calculator — Finance Hero",
    metaDescription:
      "Compute optimal Full Kelly, Half Kelly, and Quarter Kelly bet sizing and visualize how over-betting drives geometric growth negative.",
    eyebrow: "Information Theory & Sizing",
    headline: "Kelly Criterion & Geometric Growth Lab",
    intro:
      "Maximizing expected arithmetic return leads to ruin. Explore J.L. Kelly (1956) and Edward Thorp's geometric growth curve to size positions like an institution.",
    formulaTitle: "Kelly Optimal Fraction",
    formulaText: "f* = p − (1 − p) / b   |   G(f) = p·ln(1 + bf) + (1 − p)·ln(1 − f)",
    faqs: [
      {
        q: "Why do hedge funds use Half-Kelly or Quarter-Kelly instead of Full Kelly?",
        a: "Half-Kelly captures 75% of the theoretical maximum growth rate while cutting portfolio variance by 50% and protecting against estimation error.",
      },
      {
        q: "What happens if you bet more than 2× the Kelly fraction?",
        a: "Geometric growth turns negative—meaning the more trades you take, the closer your expected long-run wealth approaches zero.",
      },
    ],
    relatedLearnSlug: "risk-management-in-trading",
    relatedLearnLabel: "Read: Risk Management Playbook",
  },
  {
    slug: "debt-avalanche-calculator",
    title: "Debt Avalanche vs. Debt Snowball Calculator",
    metaTitle: "Debt Avalanche vs. Debt Snowball Calculator — Finance Hero",
    metaDescription:
      "Compare exact months to debt-free and total interest paid under Debt Avalanche (highest APR first) vs. Debt Snowball (smallest balance first).",
    eyebrow: "Debt Elimination Tool",
    headline: "Debt Avalanche vs. Debt Snowball Calculator",
    intro:
      "Avalanche minimizes total interest paid mathematically; Snowball scores quick psychological wins. Compare both on your exact balances.",
    formulaTitle: "Avalanche Priority Rule",
    formulaText: "Pay minimums on all debts → Direct 100% of extra cash to highest APR",
    faqs: [
      {
        q: "Which saves more money: Debt Avalanche or Debt Snowball?",
        a: "Debt Avalanche always equals or beats Snowball in total interest saved because it eliminates your highest-APR debt first.",
      },
      {
        q: "When is Debt Snowball useful?",
        a: "If you have several small balances under $1,000, clearing one quickly frees up monthly cash flow and builds momentum.",
      },
    ],
    relatedLearnSlug: "credit-card-minimum-payment-warning",
    relatedLearnLabel: "Read: Credit Card Minimum Payment Warning",
  },
  {
    slug: "rent-vs-buy-calculator",
    title: "Rent vs. Buy 10-Year Net Worth Calculator",
    metaTitle: "Rent vs. Buy Calculator (10-Year US Net Worth Math) — Finance Hero",
    metaDescription:
      "Compare buying a home (mortgage interest, property tax, maintenance, 9% round-trip closing/selling costs) vs. renting and investing the difference.",
    eyebrow: "Real Estate Math",
    headline: "Rent vs. Buy 10-Year Net Worth Calculator",
    intro:
      "Rent is not always 'throwing money away'—and buying is not always cheaper. Model true unrecoverable costs and opportunity cost over your horizon.",
    formulaTitle: "The 5% Unrecoverable Cost Rule",
    formulaText: "Annual Unrecoverable Cost of Owning ≈ Home Price × (Property Tax % + Maintenance % + Cost of Capital %)",
    faqs: [
      {
        q: "Why do short holding periods (under 5 years) usually favor renting?",
        a: "Transaction costs (~3% buyer closing + ~6% seller agent/closing fees = ~9% of home value) take several years of appreciation and principal paydown to recover.",
      },
      {
        q: "What is the 5% Rule in Rent vs. Buy?",
        a: "Multiply a home's price by 5% and divide by 12. If comparable rent is well below that monthly number, renting and investing the difference often builds more net worth.",
      },
    ],
    relatedLearnSlug: "rent-vs-buy-5-percent-rule",
    relatedLearnLabel: "Read: Renting vs. Buying & The 5% Rule",
  },
  {
    slug: "w2-vs-1099-calculator",
    title: "W-2 vs. 1099 Break-Even Rate Calculator",
    metaTitle: "W-2 vs. 1099 Contractor Break-Even Rate Calculator — Finance Hero",
    metaDescription:
      "Calculate the minimum 1099 hourly rate required to match a W-2 salary after 15.3% self-employment tax, health insurance, 401(k) match, and unpaid PTO.",
    eyebrow: "1099 & Freelance Math",
    headline: "W-2 vs. 1099 Break-Even Hourly Rate Calculator",
    intro:
      "Converting from W-2 to 1099 requires charging 1.35× to 1.65× your nominal hourly W-2 wage just to break even after taxes, benefits, and unpaid time off.",
    formulaTitle: "Contractor Break-Even Formula",
    formulaText: "1099 Rate = (W-2 Salary + Benefits + 401k Match + 7.65% FICA + Biz Overhead) ÷ Billable Hours",
    faqs: [
      {
        q: "Why must a 1099 contractor charge more than a W-2 employee?",
        a: "1099 contractors pay the employer half of FICA (7.65%), buy their own health insurance, receive zero paid PTO, and lose unbillable admin hours.",
      },
      {
        q: "How many billable hours per year is realistic for a full-time freelancer?",
        a: "Typically 1,500 to 1,750 billable hours per year after accounting for 2–4 weeks off and 5–8 hours/week of admin, invoicing, and client sales.",
      },
    ],
    relatedLearnSlug: "w2-vs-1099-contractor-breakeven",
    relatedLearnLabel: "Read: W-2 vs. 1099 Contractor Guide",
  },
  {
    slug: "rsu-tax-calculator",
    title: "RSU 22% Withholding Gap Estimator",
    metaTitle: "RSU Tax & 22% Supplemental Withholding Calculator — Finance Hero",
    metaDescription:
      "Calculate your exact April federal tax shortfall on vested RSUs when employer 22% supplemental withholding falls short of your 24%–37% marginal bracket.",
    eyebrow: "Equity Compensation",
    headline: "RSU 22% Supplemental Withholding Gap Estimator",
    intro:
      "Vested RSUs are taxed as ordinary W-2 wages, yet most employers withhold only a flat 22% federal rate. Calculate your exact April shortfall before holding or spending vested shares.",
    formulaTitle: "Supplemental Withholding Gap",
    formulaText: "April Shortfall = Vested RSU Value × (Your Marginal Federal Rate − 22%)",
    faqs: [
      {
        q: "Why do employers withhold 22% on RSUs if my tax bracket is 32% or 35%?",
        a: "IRS Publication 15 sets 22% as the optional flat federal withholding rate on supplemental wages under $1M—leaving high earners to settle the remaining 2%–15% via Form 1040-ES or W-4 Step 4(c).",
      },
      {
        q: "Do I get taxed again if I sell vested RSUs immediately?",
        a: "Because your cost basis resets to fair market value on the vest date, selling immediately results in ~$0 capital gain or loss.",
      },
    ],
    relatedLearnSlug: "rsus-explained-22-percent-withholding-trap",
    relatedLearnLabel: "Read: RSUs & The 22% Withholding Trap",
  },
];

export function getToolGuide(slug: string): ToolGuideSpec | undefined {
  return TOOL_GUIDES.find((t) => t.slug === slug);
}
