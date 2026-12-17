export interface FinanceStory {
  slug: string;
  era: string;
  figure: string;
  title: string;
  subtitle: string;
  workAndRise: string;
  theFailureOrStruggle: string;
  turningPointAndMovingOn: string;
  keyLessons: string[];
  modernApplication: string;
  toolHref: string;
  toolLabel: string;
  simulatorHref: string;
  simulatorLabel: string;
}

export const FINANCE_STORIES: FinanceStory[] = [
  {
    slug: "ancient-babylon-to-maritime-risk",
    era: "c. 1800 BCE – 100 BCE · Ancient World",
    figure: "Ancient Merchants & Roman Risk-Sharing",
    title: "From Ancient Clay Tablets to Modern Compounding",
    subtitle:
      "How ancient merchants survived shipwrecks, debt slavery, and zero-margin eras by inventing reserves and shared risk.",
    workAndRise:
      "Long before stock exchanges existed, merchants in Babylon and Rome financed overland caravans and Mediterranean grain ships. The Code of Hammurabi (c. 1750 BCE) already formalized interest contracts, collateral, and debt-relief clauses when harvests failed due to flood or drought.",
    theFailureOrStruggle:
      "A single pirate raid or storm could sink an entire cargo and wipe out a merchant's family into debt bondage. Those who put 100% of their silver onto one ship—or borrowed at 20%–33% interest without a reserve—lost everything on one bad voyage.",
    turningPointAndMovingOn:
      "Merchants adapted by inventing two enduring rules: keeping at least 10% of every inflow untouched as a personal reserve (the core law popularized in The Richest Man in Babylon), and splitting cargo risk across multiple ships through early maritime bottomry contracts (the ancestor of modern insurance and diversification).",
    keyLessons: [
      "Keep a permanent 10%+ capital reserve before paying lifestyle expenses.",
      "Never concentrate 100% of your net worth into a single voyage, employer, or ticker.",
      "High-interest debt compounds against you faster than physical trade can earn.",
    ],
    modernApplication:
      "Today, that exact principle lives in a 3–6 month US Treasury Bill emergency buffer paired with a diversified 500-company index ETF.",
    toolHref: "/tools/compound-interest-calculator",
    toolLabel: "Model Ancient Reserve Compounding",
    simulatorHref: "/simulator",
    simulatorLabel: "Practice Diversification in Trading Lab",
  },
  {
    slug: "benjamin-graham-1929-comeback",
    era: "1929 – 1949 · The Great Depression",
    figure: "Benjamin Graham",
    title: "Benjamin Graham: Losing 70% in 1929 and Inventing Value Investing",
    subtitle:
      "Even the father of Wall Street analysis was nearly wiped out when he used leverage—and turned that failure into Security Analysis.",
    workAndRise:
      "By 1929, Benjamin Graham was running a successful New York investment partnership and teaching at Columbia University. His quantitative arbitrage and bargain-hunting strategies had delivered strong returns through the roaring 1920s.",
    theFailureOrStruggle:
      "When the 1929 crash hit, Graham believed stocks were already cheap in 1930 and held leveraged positions on margin. Between 1929 and 1932, the Dow Jones fell 89%, and Graham's partnership lost roughly 70% of its value. He skipped his own salary, worked tirelessly to keep clients solvent, and vowed never to rely on borrowed money again.",
    turningPointAndMovingOn:
      "Rather than quitting finance, Graham dissected every mistake he made during 1929–1932 and co-authored Security Analysis (1934) and The Intelligent Investor (1949). His partnership recovered every dollar of client losses and compounded ~20% annually over the next two decades—eventually mentoring a young Warren Buffett.",
    keyLessons: [
      "Leverage turns a temporary 30% market decline into permanent ruin.",
      "Demand a Margin of Safety—buy businesses well below conservative asset and cash-flow value.",
      "Failure is data: write down why a loss happened and build a permanent rule against repeating it.",
    ],
    modernApplication:
      "Audit real balance sheets on SEC.gov before investing, and never use margin leverage on unhedged positions.",
    toolHref: "/tools/fee-killer-calculator",
    toolLabel: "Compare Low-Cost Long-Term Compounding",
    simulatorHref: "/simulator?regime=bear-capitulation-2008",
    simulatorLabel: "Survive the 2008 Crash Without Margin",
  },
  {
    slug: "jesse-livermore-fortune-and-rules",
    era: "1907 – 1940 · Early Tape Reading",
    figure: "Jesse Livermore",
    title: "Jesse Livermore: Making and Losing Fortunes When Breaking His Own Rules",
    subtitle:
      "The most famous speculator in history proved that market genius without emotional discipline still ends in drawdown.",
    workAndRise:
      "Starting as a 14-year-old quotation-board boy in Boston bucket shops, Jesse Livermore mastered price momentum and market psychology. He famously shorted the 1907 panic and made roughly $100 million (in 1929 dollars) shorting the 1929 stock market crash.",
    theFailureOrStruggle:
      "Despite his unmatched tape-reading instinct, Livermore went bankrupt multiple times—not because he couldn't read trends, but because he repeatedly broke his own rules: averaging down on losing cotton trades, over-leveraging on tips from friends, and trading out of boredom when no clear trend existed.",
    turningPointAndMovingOn:
      "Every time Livermore returned to his strict rules—waiting for pivotal breakouts, cutting losses fast, and sitting tight on winning trends—he rebuilt his capital. His biography Reminiscences of a Stock Operator (1923) remains required reading on why emotional discipline matters more than intelligence.",
    keyLessons: [
      "It is never your thinking that makes the big money—it is your sitting tight on a winning trend.",
      "Cut losses mechanically; never average down on a losing trade.",
      "The biggest enemy of a trader is overtrading when the market is sideways.",
    ],
    modernApplication:
      "Use hard OCO Stop-Loss brackets and our 1% Risk auto-sizer in the Trading Lab so tilt cannot override your rules.",
    toolHref: "/tools/position-size-calculator",
    toolLabel: "Calculate Exact 1% Position Size",
    simulatorHref: "/simulator?regime=momentum-breakout-2023",
    simulatorLabel: "Practice Letting Winners Run",
  },
  {
    slug: "john-templeton-1939-maximum-pessimism",
    era: "1939 – 1992 · Global Contrarian Investing",
    figure: "Sir John Templeton",
    title: "Sir John Templeton: Buying 104 Distressed Stocks During 1939 Panic",
    subtitle:
      "When war broke out in Europe and everyone panicked, a 26-year-old analyst bet on human resilience—and turned $10,000 into a fortune.",
    workAndRise:
      "Born in rural Tennessee and educated at Yale and Oxford as a Rhodes Scholar, John Templeton started his career in New York right in the shadow of the Great Depression.",
    theFailureOrStruggle:
      "In September 1939, World War II erupted in Europe. Markets were gripped by despair after a decade of depression. Most investors froze in cash, convinced the global economy was finished.",
    turningPointAndMovingOn:
      "Templeton borrowed $10,000 and instructed his broker to buy $100 worth of every US company trading under $1 per share—104 companies total (including 34 in bankruptcy). Four years later, 100 of the 104 companies were profitable, multiplying his stake roughly fourfold and launching Templeton Growth Fund—one of the best-performing global funds of the 20th century.",
    keyLessons: [
      "The time of maximum pessimism is the best time to buy—if you are diversified across many businesses.",
      "Look globally and objectively when domestic sentiment is blinded by fear or euphoria.",
      "Keep emotional distance from daily headlines; focus on 5-to-10-year earning power.",
    ],
    modernApplication:
      "Keep an emergency cash/T-Bill buffer so you can rebalance into broad index ETFs during 20%–30% bear markets.",
    toolHref: "/tools/debt-vs-invest-calculator",
    toolLabel: "Model Capital Deployment Decisions",
    simulatorHref: "/simulator?regime=liquidity-shock-2020",
    simulatorLabel: "Replay the 2020 Crash & Recovery",
  },
  {
    slug: "jack-bogle-fired-to-vanguard",
    era: "1951 – 2019 · The Index Revolution",
    figure: "John 'Jack' Bogle",
    title: "Jack Bogle: Fired in 1974, Then Built Vanguard From Nothing",
    subtitle:
      "How a humiliating firing pushed Bogle to invent the retail index fund—saving everyday investors hundreds of billions in fees.",
    workAndRise:
      "Jack Bogle wrote his 1951 Princeton senior thesis arguing that mutual funds could not beat the market average after fees, then rose to become CEO of Wellington Management by age 40.",
    theFailureOrStruggle:
      "During the brutal 1973–1974 bear market, a merger Bogle had championed unraveled and his partners voted to fire him in January 1974. At age 44, with a history of severe heart trouble, his Wall Street career looked finished.",
    turningPointAndMovingOn:
      "Refusing to walk away, Bogle negotiated to run a small administrative spin-off he named Vanguard, owned by the fund shareholders rather than outside stockholders. In 1976 he launched the First Index Investment Trust (now the Vanguard 500 Index Fund). Wall Street mocked it as 'Bogle's Folly'—raising only $11 million initially—until decades of compounding proved low-cost indexing beat 85%+ of active managers.",
    keyLessons: [
      "In investing, you get what you don't pay for—every 1% fee compounds against you.",
      "A career setback can force you to build something far more durable than the job you lost.",
      "Simple, boring, low-cost ownership beats complex high-fee products over 20–30 years.",
    ],
    modernApplication:
      "Audit your 401(k) and brokerage expense ratios today—aim for 0.03%–0.08% core index ETFs.",
    toolHref: "/tools/fee-killer-calculator",
    toolLabel: "See How Much Fees Cost You",
    simulatorHref: "/simulator",
    simulatorLabel: "Test Index & Active Trading Side-by-Side",
  },
];

export function getFinanceStory(slug: string): FinanceStory | undefined {
  return FINANCE_STORIES.find((s) => s.slug === slug);
}
