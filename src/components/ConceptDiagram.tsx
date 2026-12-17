import { DiagramType } from "@/data/compendium";

export function ConceptDiagram({ type }: { type: DiagramType }) {
  if (type === "drawdown") {
    const bars = [
      { loss: "-10%", gain: "+11%", lossH: 20, gainH: 22 },
      { loss: "-25%", gain: "+33%", lossH: 50, gainH: 66 },
      { loss: "-50%", gain: "+100%", lossH: 100, gainH: 165 },
      { loss: "-75%", gain: "+300%", lossH: 140, gainH: 210 },
    ];
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Drawdown vs. Recovery Effort
        </p>
        <svg viewBox="0 0 600 240" className="w-full h-auto">
          {bars.map((b, i) => {
            const x = 60 + i * 135;
            return (
              <g key={b.loss}>
                <rect x={x} y={200 - b.lossH} width="38" height={b.lossH} rx="4" fill="#B3261E" opacity="0.85" />
                <text x={x + 19} y={200 - b.lossH - 6} textAnchor="middle" fontSize="11" fill="#B3261E" fontFamily="monospace">
                  {b.loss}
                </text>
                <rect x={x + 44} y={200 - b.gainH} width="38" height={b.gainH} rx="4" fill="#0F2537" />
                <text x={x + 63} y={200 - b.gainH - 6} textAnchor="middle" fontSize="11" fill="#0F2537" fontFamily="monospace" fontWeight="600">
                  {b.gain}
                </text>
                <text x={x + 41} y="222" textAnchor="middle" fontSize="10" fill="#767670">
                  Case {i + 1}
                </text>
              </g>
            );
          })}
          <line x1="30" y1="200" x2="570" y2="200" stroke="#D5D0C7" strokeWidth="1" />
        </svg>
        <div className="mt-2 flex gap-5 text-xs text-slateInk">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-crimson inline-block" /> Drawdown
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-navy inline-block" /> Gain Required to Recover
          </span>
        </div>
      </div>
    );
  }

  if (type === "margin") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Intrinsic Value vs. Purchase Price
        </p>
        <svg viewBox="0 0 600 200" className="w-full h-auto">
          <rect x="60" y="35" width="480" height="42" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.5" />
          <text x="300" y="61" textAnchor="middle" fontSize="13" fill="#0F2537" fontWeight="600">
            Estimated Intrinsic Value ($100)
          </text>

          <rect x="60" y="105" width="310" height="42" rx="6" fill="#1B6B4A" opacity="0.14" stroke="#1B6B4A" strokeWidth="1.5" />
          <text x="215" y="131" textAnchor="middle" fontSize="13" fill="#1B6B4A" fontWeight="600">
            Disciplined Entry Price ($65)
          </text>

          <rect x="370" y="105" width="170" height="42" rx="6" fill="#9A7B3E" opacity="0.16" stroke="#9A7B3E" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="455" y="131" textAnchor="middle" fontSize="12" fill="#9A7B3E" fontWeight="600">
            35% Margin of Safety
          </text>

          <text x="300" y="178" textAnchor="middle" fontSize="11" fill="#4A4A46">
            Error buffer absorbs forecasting mistakes before permanent capital loss occurs.
          </text>
        </svg>
      </div>
    );
  }

  if (type === "asymmetry") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · 3:1 Payoff Geometry (40% Win Rate = +0.60R / Trade)
        </p>
        <svg viewBox="0 0 600 210" className="w-full h-auto">
          <line x1="40" y1="150" x2="560" y2="150" stroke="#D5D0C7" strokeWidth="1" />
          {[
            { label: "Trade 1", val: -1, win: false },
            { label: "Trade 2", val: -1, win: false },
            { label: "Trade 3", val: 3, win: true },
            { label: "Trade 4", val: -1, win: false },
            { label: "Trade 5", val: 3, win: true },
          ].map((t, i) => {
            const x = 68 + i * 100;
            const h = Math.abs(t.val) * 35;
            const y = t.win ? 150 - h : 150;
            return (
              <g key={t.label}>
                <rect
                  x={x}
                  y={y}
                  width="54"
                  height={h}
                  rx="4"
                  fill={t.win ? "#1B6B4A" : "#B3261E"}
                  opacity={t.win ? 0.9 : 0.78}
                />
                <text
                  x={x + 27}
                  y={t.win ? y - 7 : y + h + 14}
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="600"
                  fill={t.win ? "#1B6B4A" : "#B3261E"}
                >
                  {t.win ? "+3R" : "-1R"}
                </text>
                <text x={x + 27} y="200" textAnchor="middle" fontSize="10" fill="#767670">
                  {t.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (type === "order-execution") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Market vs. Limit vs. Stop Execution
        </p>
        <svg viewBox="0 0 600 215" className="w-full h-auto">
          <line x1="60" y1="108" x2="540" y2="108" stroke="#0F2537" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="540" y="99" textAnchor="end" fontSize="11" fill="#0F2537" fontWeight="600">
            Current Market Price ($100)
          </text>

          <rect x="60" y="34" width="210" height="44" rx="6" fill="#FFFFFF" stroke="#B3261E" strokeWidth="1.5" />
          <text x="165" y="54" textAnchor="middle" fontSize="12" fill="#B3261E" fontWeight="600">
            Buy Stop ($104)
          </text>
          <text x="165" y="69" textAnchor="middle" fontSize="10" fill="#4A4A46">
            Triggers only on upward breakout
          </text>

          <rect x="330" y="34" width="210" height="44" rx="6" fill="#FFFFFF" stroke="#1B6B4A" strokeWidth="1.5" />
          <text x="435" y="54" textAnchor="middle" fontSize="12" fill="#1B6B4A" fontWeight="600">
            Sell Limit ($106)
          </text>
          <text x="435" y="69" textAnchor="middle" fontSize="10" fill="#4A4A46">
            Take-profit at target or better
          </text>

          <rect x="60" y="136" width="210" height="44" rx="6" fill="#FFFFFF" stroke="#1B6B4A" strokeWidth="1.5" />
          <text x="165" y="156" textAnchor="middle" fontSize="12" fill="#1B6B4A" fontWeight="600">
            Buy Limit ($96)
          </text>
          <text x="165" y="171" textAnchor="middle" fontSize="10" fill="#4A4A46">
            Fills only at discount or lower
          </text>

          <rect x="330" y="136" width="210" height="44" rx="6" fill="#FFFFFF" stroke="#B3261E" strokeWidth="1.5" />
          <text x="435" y="156" textAnchor="middle" fontSize="12" fill="#B3261E" fontWeight="600">
            Sell Stop ($95)
          </text>
          <text x="435" y="171" textAnchor="middle" fontSize="10" fill="#4A4A46">
            Protective stop-loss floor
          </text>
        </svg>
      </div>
    );
  }

  if (type === "capital-ladder") {
    const steps = [
      { n: "Stage 1", title: "3–6 Mo Cash Buffer", sub: "Prevents forced selling", y: 145, h: 45, fill: "#9A7B3E" },
      { n: "Stage 2", title: "Broad Index Core", sub: "Low-cost compounding", y: 105, h: 85, fill: "#0F2537" },
      { n: "Stage 3", title: "Tax-Advantaged", sub: "401(k) / IRA shield", y: 65, h: 125, fill: "#1B6B4A" },
      { n: "Stage 4", title: "Satellite / Active", sub: "Capped risk sleeve", y: 30, h: 160, fill: "#4A4A46" },
    ];
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · The 4-Stage Capital Allocation Ladder
        </p>
        <svg viewBox="0 0 600 220" className="w-full h-auto">
          {steps.map((s, i) => {
            const x = 45 + i * 135;
            return (
              <g key={s.n}>
                <rect x={x} y={s.y} width="112" height={s.h} rx="6" fill={s.fill} opacity="0.14" stroke={s.fill} strokeWidth="1.5" />
                <text x={x + 56} y={s.y + 18} textAnchor="middle" fontSize="10" fill={s.fill} fontWeight="600">
                  {s.n}
                </text>
                <text x={x + 56} y={s.y + 34} textAnchor="middle" fontSize="11" fill="#141413" fontWeight="600">
                  {s.title}
                </text>
                <text x={x + 56} y="208" textAnchor="middle" fontSize="10" fill="#767670">
                  {s.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (type === "gold-hedge") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Fiat Purchasing Power vs. Real Store of Value
        </p>
        <svg viewBox="0 0 600 210" className="w-full h-auto">
          <line x1="50" y1="175" x2="550" y2="175" stroke="#D5D0C7" strokeWidth="1" />
          <path d="M 50 55 Q 280 95, 550 152" fill="none" stroke="#B3261E" strokeWidth="2.2" />
          <path d="M 50 120 Q 280 98, 550 48" fill="none" stroke="#9A7B3E" strokeWidth="2.4" />
          <text x="545" y="142" textAnchor="end" fontSize="11" fill="#B3261E" fontWeight="600">
            Uninvested Cash Purchasing Power
          </text>
          <text x="545" y="38" textAnchor="end" fontSize="11" fill="#9A7B3E" fontWeight="600">
            Hard Asset / Gold Inflation Hedge
          </text>
          <text x="50" y="195" fontSize="10" fill="#767670">Year 0</text>
          <text x="300" y="195" textAnchor="middle" fontSize="10" fill="#767670">Inflationary Cycle</text>
          <text x="550" y="195" textAnchor="end" fontSize="10" fill="#767670">Year 20</text>
        </svg>
      </div>
    );
  }

  if (type === "index-fee-drag") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · How a 1.5% Annual Fee Erodes 30-Year Compounding
        </p>
        <svg viewBox="0 0 600 210" className="w-full h-auto">
          <rect x="70" y="35" width="190" height="140" rx="6" fill="#1B6B4A" opacity="0.14" stroke="#1B6B4A" strokeWidth="1.5" />
          <text x="165" y="95" textAnchor="middle" fontSize="13" fill="#1B6B4A" fontWeight="600">
            0.03% Index ETF
          </text>
          <text x="165" y="116" textAnchor="middle" fontSize="16" fontFamily="monospace" fill="#141413" fontWeight="700">
            $1,006,265
          </text>

          <rect x="340" y="82" width="190" height="93" rx="6" fill="#B3261E" opacity="0.12" stroke="#B3261E" strokeWidth="1.5" />
          <text x="435" y="122" textAnchor="middle" fontSize="13" fill="#B3261E" fontWeight="600">
            1.50% High-Fee Fund
          </text>
          <text x="435" y="143" textAnchor="middle" fontSize="16" fontFamily="monospace" fill="#141413" fontWeight="700">
            $661,436
          </text>

          <text x="300" y="200" textAnchor="middle" fontSize="11" fill="#4A4A46">
            $100k initial + $500/mo over 25 years at 8.5% gross return: fees consume $344,829.
          </text>
        </svg>
      </div>
    );
  }

  if (type === "systematic-edge") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Discretionary Guessing vs. Systematic Backtesting
        </p>
        <svg viewBox="0 0 600 210" className="w-full h-auto">
          <rect x="40" y="36" width="150" height="58" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.5" />
          <text x="115" y="61" textAnchor="middle" fontSize="12" fill="#0F2537" fontWeight="600">1. Hypothesis</text>
          <text x="115" y="78" textAnchor="middle" fontSize="10" fill="#4A4A46">Explicit entry/exit rules</text>

          <line x1="190" y1="65" x2="225" y2="65" stroke="#9A7B3E" strokeWidth="1.5" />

          <rect x="225" y="36" width="150" height="58" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.5" />
          <text x="300" y="61" textAnchor="middle" fontSize="12" fill="#0F2537" fontWeight="600">2. Out-of-Sample</text>
          <text x="300" y="78" textAnchor="middle" fontSize="10" fill="#4A4A46">Test across bear/bull</text>

          <line x1="375" y1="65" x2="410" y2="65" stroke="#9A7B3E" strokeWidth="1.5" />

          <rect x="410" y="36" width="150" height="58" rx="6" fill="#1B6B4A" opacity="0.12" stroke="#1B6B4A" strokeWidth="1.5" />
          <text x="485" y="61" textAnchor="middle" fontSize="12" fill="#1B6B4A" fontWeight="600">3. Live Sizing</text>
          <text x="485" y="78" textAnchor="middle" fontSize="10" fill="#4A4A46">Volatility-adjusted risk</text>

          <rect x="40" y="122" width="520" height="56" rx="6" fill="#FFFFFF" stroke="#E5E2DC" strokeWidth="1.5" />
          <text x="300" y="146" textAnchor="middle" fontSize="12" fill="#141413" fontWeight="600">
            Expectancy = (Win% × Avg Win) − (Loss% × Avg Loss) − Slippage
          </text>
          <text x="300" y="164" textAnchor="middle" fontSize="10" fill="#767670">
            Edge without slippage modeling disappears in live execution.
          </text>
        </svg>
      </div>
    );
  }

  if (type === "options-payoff") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Long Call Payoff at Expiration ($100 Strike, $4 Premium)
        </p>
        <svg viewBox="0 0 600 215" className="w-full h-auto">
          <line x1="60" y1="130" x2="540" y2="130" stroke="#D5D0C7" strokeWidth="1" />
          <path d="M 60 165 L 300 165 L 520 35" fill="none" stroke="#0F2537" strokeWidth="2.4" />
          <circle cx="300" cy="165" r="4" fill="#9A7B3E" />
          <circle cx="358" cy="130" r="4.5" fill="#1B6B4A" />
          <text x="175" y="155" textAnchor="middle" fontSize="11" fill="#B3261E" fontWeight="600">
            Max Loss = -$400 (Premium Paid)
          </text>
          <text x="358" y="116" textAnchor="middle" fontSize="11" fill="#1B6B4A" fontWeight="600">
            Break-Even ($104)
          </text>
          <text x="515" y="28" textAnchor="end" fontSize="11" fill="#0F2537" fontWeight="600">
            Uncapped Upside Above $104
          </text>
          <text x="60" y="195" fontSize="10" fill="#767670">Stock $85</text>
          <text x="300" y="195" textAnchor="middle" fontSize="10" fill="#767670">Strike $100</text>
          <text x="520" y="195" textAnchor="end" fontSize="10" fill="#767670">Stock $125</text>
        </svg>
      </div>
    );
  }

  if (type === "candlestick-anatomy") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Bullish vs. Bearish Candlestick Anatomy (OHLC)
        </p>
        <svg viewBox="0 0 600 220" className="w-full h-auto">
          {/* Bullish Candle */}
          <line x1="160" y1="30" x2="160" y2="185" stroke="#1B6B4A" strokeWidth="2" />
          <rect x="136" y="65" width="48" height="82" rx="3" fill="#1B6B4A" />
          <text x="200" y="38" fontSize="11" fill="#141413">High (Intraday Peak)</text>
          <text x="200" y="72" fontSize="11" fill="#1B6B4A" fontWeight="600">Close (Buyers Won)</text>
          <text x="200" y="144" fontSize="11" fill="#141413">Open</text>
          <text x="200" y="185" fontSize="11" fill="#767670">Low (Rejection Wick)</text>

          {/* Bearish Candle */}
          <line x1="420" y1="30" x2="420" y2="185" stroke="#B3261E" strokeWidth="2" />
          <rect x="396" y="65" width="48" height="82" rx="3" fill="#B3261E" />
          <text x="460" y="38" fontSize="11" fill="#141413">High (Rejection Wick)</text>
          <text x="460" y="72" fontSize="11" fill="#141413">Open</text>
          <text x="460" y="144" fontSize="11" fill="#B3261E" fontWeight="600">Close (Sellers Won)</text>
          <text x="460" y="185" fontSize="11" fill="#767670">Low (Intraday Floor)</text>
        </svg>
      </div>
    );
  }

  if (type === "w2-anatomy") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Official IRS Form W-2 Box Anatomy (Why Box 1 ≠ Box 3 &amp; 5)
        </p>
        <svg viewBox="0 0 600 220" className="w-full h-auto">
          <rect x="40" y="25" width="245" height="72" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.5" />
          <text x="54" y="47" fontSize="10" fill="#767670" fontWeight="600">BOX 1 · FEDERAL TAXABLE WAGES</text>
          <text x="54" y="68" fontSize="15" fontFamily="monospace" fontWeight="700" fill="#0F2537">$70,920</text>
          <text x="54" y="84" fontSize="10" fill="#4A4A46">Excludes 401(k) + HSA + Health</text>

          <rect x="315" y="25" width="245" height="72" rx="6" fill="#FFFFFF" stroke="#1B6B4A" strokeWidth="1.5" />
          <text x="329" y="47" fontSize="10" fill="#767670" fontWeight="600">BOX 3 &amp; 5 · FICA WAGES (SS + MED)</text>
          <text x="329" y="68" fontSize="15" fontFamily="monospace" fontWeight="700" fill="#1B6B4A">$75,600</text>
          <text x="329" y="84" fontSize="10" fill="#4A4A46">401(k) IS still taxed for FICA</text>

          <rect x="40" y="120" width="520" height="74" rx="6" fill="#FFFFFF" stroke="#9A7B3E" strokeWidth="1.5" />
          <text x="54" y="142" fontSize="10" fill="#9A7B3E" fontWeight="600">BOX 12 · KEY TAX-SHELTER CODES</text>
          <text x="54" y="164" fontSize="11" fontFamily="monospace" fill="#141413">Code D: Traditional 401(k)   |   Code W: HSA   |   Code DD: Health Insurance</text>
          <text x="54" y="182" fontSize="10" fill="#767670">Code DD is informational only — not taxable income.</text>
        </svg>
      </div>
    );
  }

  if (type === "loan-estimate-junk-fees") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · CFPB Mortgage Loan Estimate Page 2 Fee Inspection
        </p>
        <svg viewBox="0 0 600 220" className="w-full h-auto">
          <rect x="40" y="28" width="160" height="150" rx="6" fill="#FFFFFF" stroke="#B3261E" strokeWidth="1.5" />
          <text x="120" y="52" textAnchor="middle" fontSize="11" fill="#B3261E" fontWeight="600">Box A · Origination</text>
          <text x="120" y="72" textAnchor="middle" fontSize="10" fill="#4A4A46">Lender Junk Fees</text>
          <text x="120" y="96" textAnchor="middle" fontSize="10" fill="#4A4A46">Points, Processing,</text>
          <text x="120" y="112" textAnchor="middle" fontSize="10" fill="#4A4A46">Underwriting</text>
          <text x="120" y="156" textAnchor="middle" fontSize="11" fill="#B3261E" fontWeight="600">NEGOTIATE / SHOP</text>

          <rect x="220" y="28" width="160" height="150" rx="6" fill="#FFFFFF" stroke="#9A7B3E" strokeWidth="1.5" />
          <text x="300" y="52" textAnchor="middle" fontSize="11" fill="#9A7B3E" fontWeight="600">Box C · Services</text>
          <text x="300" y="72" textAnchor="middle" fontSize="10" fill="#4A4A46">You Can Shop For</text>
          <text x="300" y="96" textAnchor="middle" fontSize="10" fill="#4A4A46">Title Insurance,</text>
          <text x="300" y="112" textAnchor="middle" fontSize="10" fill="#4A4A46">Settlement Agent</text>
          <text x="300" y="156" textAnchor="middle" fontSize="11" fill="#9A7B3E" fontWeight="600">10% TOLERANCE CAP</text>

          <rect x="400" y="28" width="160" height="150" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.5" />
          <text x="480" y="52" textAnchor="middle" fontSize="11" fill="#0F2537" fontWeight="600">Box F &amp; G · Escrows</text>
          <text x="480" y="72" textAnchor="middle" fontSize="10" fill="#4A4A46">Your Own Prepaids</text>
          <text x="480" y="96" textAnchor="middle" fontSize="10" fill="#4A4A46">Property Tax &amp;</text>
          <text x="480" y="112" textAnchor="middle" fontSize="10" fill="#4A4A46">Home Insurance</text>
          <text x="480" y="156" textAnchor="middle" fontSize="11" fill="#0F2537" fontWeight="600">SAME ACROSS LENDERS</text>
        </svg>
      </div>
    );
  }

  if (type === "tax-form-1099b") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Form 1099-B Cost Basis &amp; Wash-Sale Adjustment (Box 1g)
        </p>
        <svg viewBox="0 0 600 215" className="w-full h-auto">
          <rect x="45" y="40" width="150" height="64" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.5" />
          <text x="120" y="65" textAnchor="middle" fontSize="11" fill="#0F2537" fontWeight="600">Box 1d · Proceeds</text>
          <text x="120" y="86" textAnchor="middle" fontSize="14" fontFamily="monospace" fill="#141413">$9,000</text>

          <rect x="225" y="40" width="150" height="64" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.5" />
          <text x="300" y="65" textAnchor="middle" fontSize="11" fill="#0F2537" fontWeight="600">Box 1e · Cost Basis</text>
          <text x="300" y="86" textAnchor="middle" fontSize="14" fontFamily="monospace" fill="#141413">$11,000</text>

          <rect x="405" y="40" width="150" height="64" rx="6" fill="#FFFFFF" stroke="#B3261E" strokeWidth="1.5" />
          <text x="480" y="65" textAnchor="middle" fontSize="11" fill="#B3261E" fontWeight="600">Box 1g · Wash Sale</text>
          <text x="480" y="86" textAnchor="middle" fontSize="14" fontFamily="monospace" fill="#B3261E">+$2,000</text>

          <rect x="45" y="130" width="510" height="58" rx="6" fill="#FFFFFF" stroke="#9A7B3E" strokeWidth="1.5" />
          <text x="300" y="155" textAnchor="middle" fontSize="12" fill="#141413" fontWeight="600">
            Disallowed $2,000 loss is added to the replacement shares&apos; basis (not lost forever)
          </text>
          <text x="300" y="174" textAnchor="middle" fontSize="10" fill="#767670">
            Avoid triggering Box 1g by waiting 31+ days before repurchasing a substantially identical security.
          </text>
        </svg>
      </div>
    );
  }

  if (type === "credit-yield-risk") {
    const tiers = [
      { label: "US T-Bills", yield: "4.5%", risk: "Sovereign", h: 55, fill: "#1B6B4A" },
      { label: "Inv. Grade", yield: "5.4%", risk: "Low Default", h: 75, fill: "#0F2537" },
      { label: "Private Credit", yield: "9.8%", risk: "Illiquid", h: 120, fill: "#9A7B3E" },
      { label: "P2P / Unsecured", yield: "11.5%*", risk: "High Default", h: 145, fill: "#B3261E" },
    ];
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Gross Yield vs. Default &amp; Illiquidity Risk
        </p>
        <svg viewBox="0 0 600 220" className="w-full h-auto">
          <line x1="40" y1="175" x2="560" y2="175" stroke="#D5D0C7" strokeWidth="1" />
          {tiers.map((t, i) => {
            const x = 68 + i * 125;
            return (
              <g key={t.label}>
                <rect x={x} y={175 - t.h} width="72" height={t.h} rx="5" fill={t.fill} opacity="0.18" stroke={t.fill} strokeWidth="1.5" />
                <text x={x + 36} y={175 - t.h - 7} textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="600" fill={t.fill}>
                  {t.yield}
                </text>
                <text x={x + 36} y="193" textAnchor="middle" fontSize="11" fill="#141413" fontWeight="600">
                  {t.label}
                </text>
                <text x={x + 36} y="208" textAnchor="middle" fontSize="10" fill="#767670">
                  {t.risk}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // compounding
  return (
    <div className="rounded-xl border border-hairline bg-alabaster p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
        Visual Law · Exponential Inflection Over 30 Years
      </p>
      <svg viewBox="0 0 600 210" className="w-full h-auto">
        <path
          d="M 50 175 Q 290 165, 550 30 L 550 175 Z"
          fill="rgba(15, 37, 55, 0.08)"
        />
        <path
          d="M 50 175 Q 290 165, 550 30"
          fill="none"
          stroke="#0F2537"
          strokeWidth="2.5"
        />
        <path
          d="M 50 175 L 550 125"
          fill="none"
          stroke="#9A7B3E"
          strokeWidth="1.8"
          strokeDasharray="5 4"
        />
        <circle cx="550" cy="30" r="4.5" fill="#1B6B4A" />
        <text x="542" y="22" textAnchor="end" fontSize="11" fill="#1B6B4A" fontWeight="600">
          80% of wealth arrives in final decade
        </text>
        <text x="50" y="195" fontSize="10" fill="#767670">Year 0</text>
        <text x="300" y="195" textAnchor="middle" fontSize="10" fill="#767670">Year 15</text>
        <text x="550" y="195" textAnchor="end" fontSize="10" fill="#767670">Year 30</text>
      </svg>
    </div>
  );
}
