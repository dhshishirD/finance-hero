"use client";

import { useState } from "react";
import { FileSearch, Info } from "lucide-react";

interface DocumentField {
  id: string;
  code: string;
  label: string;
  sampleValue: string;
  meaning: string;
  proTip: string;
}

interface DocumentBlueprint {
  title: string;
  agencySource: string;
  subtitle: string;
  fields: DocumentField[];
}

const DOCUMENT_BLUEPRINTS: Record<string, DocumentBlueprint> = {
  "w2-anatomy": {
    title: "Interactive IRS Form W-2 X-Ray",
    agencySource: "IRS.gov · Wage & Tax Statement",
    subtitle: "Click any box on the form to inspect how it affects your Form 1040 tax return.",
    fields: [
      {
        id: "w2-box1",
        code: "Box 1",
        label: "Wages, tips, other comp.",
        sampleValue: "$82,400.00",
        meaning:
          "Your federal taxable wages AFTER pre-tax deductions like Traditional 401(k), HSA, and Section 125 health premiums are subtracted.",
        proTip:
          "Do not panic if Box 1 is lower than your offer letter salary—pre-tax 401(k) and health deductions legally shrink Box 1.",
      },
      {
        id: "w2-box2",
        code: "Box 2",
        label: "Federal income tax withheld",
        sampleValue: "$10,180.00",
        meaning:
          "Total federal income tax your employer already sent to the IRS from your paychecks during the year.",
        proTip:
          "If Box 2 exceeds your actual Form 1040 tax liability, you receive a refund; if it is lower, you owe the difference.",
      },
      {
        id: "w2-box3",
        code: "Box 3 & 4",
        label: "Social Security wages & tax (6.2%)",
        sampleValue: "$90,000.00 / $5,580.00",
        meaning:
          "Wages subject to the 6.2% Social Security tax up to the annual IRS wage base cap. Pre-tax 401(k) does NOT reduce Box 3.",
        proTip:
          "If you switched jobs mid-year and combined wages exceeded the annual Social Security cap, claim excess Box 4 withholding back on Schedule 3.",
      },
      {
        id: "w2-box5",
        code: "Box 5 & 6",
        label: "Medicare wages & tax (1.45%)",
        sampleValue: "$90,000.00 / $1,305.00",
        meaning:
          "All gross wages minus HSA/health premiums (no income cap). High earners over $200k single also pay an extra 0.9% Additional Medicare Tax.",
        proTip:
          "HSA payroll deductions are one of the few deductions exempt from both Federal AND FICA (Boxes 3 & 5) taxes.",
      },
      {
        id: "w2-box12d",
        code: "Box 12 · D",
        label: "Traditional 401(k) deferrals",
        sampleValue: "$7,600.00",
        meaning:
          "Your pre-tax employee 401(k) contributions. Code AA indicates Roth 401(k) contributions instead.",
        proTip:
          "Verify this matches your final year-end paystub so you do not accidentally exceed the annual IRS 401(k) limit across two jobs.",
      },
      {
        id: "w2-box12dd",
        code: "Box 12 · DD",
        label: "Employer-sponsored health coverage",
        sampleValue: "$11,420.00",
        meaning:
          "Informational only: combined employer + employee cost of your health insurance. It is NOT taxable income.",
        proTip:
          "Many filers mistakenly think Code DD increases their taxes—it is strictly informational under the ACA.",
      },
    ],
  },
  "loan-estimate-junk-fees": {
    title: "Interactive Mortgage Loan Estimate X-Ray",
    agencySource: "CFPB.gov · 3-Page Loan Estimate",
    subtitle: "Click any closing cost section to spot negotiable lender fees vs. fixed government charges.",
    fields: [
      {
        id: "le-a",
        code: "Section A",
        label: "Origination Charges (Lender Fees)",
        sampleValue: "$2,850.00",
        meaning:
          "Direct fees charged by the lender: Points, Application Fee, Underwriting Fee, and Processing Fee.",
        proTip:
          "Section A is 100% negotiable and the single best number to compare across 3 lenders on the same day.",
      },
      {
        id: "le-b",
        code: "Section B",
        label: "Services You Cannot Shop For",
        sampleValue: "$1,120.00",
        meaning:
          "Appraisal, credit report, and flood certification ordered directly by the lender.",
        proTip:
          "Legally capped by CFPB zero-tolerance rules—they cannot jump wildly at closing unless your loan terms change.",
      },
      {
        id: "le-c",
        code: "Section C",
        label: "Services You Can Shop For",
        sampleValue: "$1,940.00",
        meaning:
          "Title search, lender's title insurance, settlement/closing agent, and survey.",
        proTip:
          "You have the legal right to pick your own title/settlement company from the Written List of Providers to save $400–$1,000+.",
      },
      {
        id: "le-e",
        code: "Section E",
        label: "Taxes & Government Fees",
        sampleValue: "$1,450.00",
        meaning:
          "County recording fees and state/local transfer taxes. Set by law, not by your lender.",
        proTip:
          "These should be nearly identical across every lender quote for the exact same property address.",
      },
      {
        id: "le-g",
        code: "Section G",
        label: "Initial Escrow Payment at Closing",
        sampleValue: "$3,600.00",
        meaning:
          "Pre-funded property tax and homeowners insurance reserve held in your escrow account.",
        proTip:
          "Escrow is YOUR money set aside for future bills—not a lender fee. Do not confuse it with Section A junk fees.",
      },
    ],
  },
  "tax-form-1099b": {
    title: "Interactive IRS Form 1099-B X-Ray",
    agencySource: "IRS.gov · Proceeds From Broker Transactions",
    subtitle: "Click any box to see how cost basis, holding period, and wash sales flow to Schedule D.",
    fields: [
      {
        id: "1099b-1b",
        code: "Box 1b / 1c",
        label: "Date Acquired & Date Sold",
        sampleValue: "02/14/2025 → 03/20/2026",
        meaning:
          "Determines whether the gain is Short-Term (≤ 1 year, ordinary tax rates) or Long-Term (> 1 year, 0%/15%/20% rates).",
        proTip:
          "Waiting even 1 extra day past 365 days can cut your federal tax rate on a profitable trade nearly in half.",
      },
      {
        id: "1099b-1d",
        code: "Box 1d",
        label: "Proceeds (Gross Sale Price)",
        sampleValue: "$18,450.00",
        meaning:
          "Total cash received from selling the shares after brokerage commissions.",
        proTip:
          "You are never taxed on Box 1d alone—always subtract Box 1e (Cost Basis) first.",
      },
      {
        id: "1099b-1e",
        code: "Box 1e",
        label: "Cost or Other Basis",
        sampleValue: "$14,200.00",
        meaning:
          "What you originally paid for the shares, adjusted for splits, return of capital, or disallowed wash sales.",
        proTip:
          "For RSU grants, verify Box 1e reflects the FMV already taxed on your W-2—otherwise you risk double taxation.",
      },
      {
        id: "1099b-1g",
        code: "Box 1g",
        label: "Wash Sale Loss Disallowed",
        sampleValue: "$640.00",
        meaning:
          "Loss temporarily disallowed because you bought the same or substantially identical security within 30 days before or after selling at a loss.",
        proTip:
          "The disallowed loss isn't gone forever—it gets added to the cost basis of the replacement shares.",
      },
    ],
  },
  paystub: {
    title: "Interactive US Paystub X-Ray",
    agencySource: "IRS.gov & SSA.gov · Bi-Weekly Paycheck Anatomy",
    subtitle: "Click any paycheck line to see why Net Pay differs from Gross Salary.",
    fields: [
      {
        id: "ps-gross",
        code: "Gross Pay",
        label: "Bi-Weekly Salary (26 periods)",
        sampleValue: "$3,461.54",
        meaning: "Your annual salary ($90,000) divided by 26 bi-weekly pay periods before any deductions.",
        proTip: "Paid bi-weekly? Two months each year have 3 paychecks—ideal for extra savings or debt payoff.",
      },
      {
        id: "ps-pretax",
        code: "Pre-Tax",
        label: "401(k) (8%) + HSA + Medical",
        sampleValue: "-$465.00",
        meaning: "Subtracted BEFORE federal and most state income taxes are calculated.",
        proTip: "If you are in the 22% federal bracket, a $277 Traditional 401(k) deferral only reduces your paycheck by ~$216.",
      },
      {
        id: "ps-fica",
        code: "FICA",
        label: "Social Security (6.2%) + Medicare (1.45%)",
        sampleValue: "-$253.98",
        meaning: "Mandatory federal payroll taxes (7.65% combined) funding Social Security and Medicare.",
        proTip: "Pre-tax 401(k) does NOT dodge FICA, whereas Section 125 health & HSA payroll deductions do.",
      },
      {
        id: "ps-fed",
        code: "Fed Tax",
        label: "Federal Income Tax Withheld",
        sampleValue: "-$348.20",
        meaning: "Estimated federal tax calculated from your Form W-4 and IRS Publication 15-T tables.",
        proTip: "Getting a huge $4,000+ tax refund means you over-withheld all year. Adjust Form W-4 to keep more per paycheck.",
      },
      {
        id: "ps-net",
        code: "Net Pay",
        label: "Take-Home Direct Deposit",
        sampleValue: "$2,394.36",
        meaning: "Actual cash deposited into your checking account after all taxes, benefits, and retirement deferrals.",
        proTip: "Build your monthly budget strictly from Net Pay—never from Gross Salary.",
      },
    ],
  },
};

export function resolveDocumentXRayKey(slug: string, diagramType: string): string | null {
  if (diagramType === "w2-anatomy" || slug.includes("w-2")) return "w2-anatomy";
  if (diagramType === "loan-estimate-junk-fees" || slug.includes("loan-estimate") || slug.includes("closing-disclosure")) {
    return "loan-estimate-junk-fees";
  }
  if (diagramType === "tax-form-1099b" || slug.includes("1099")) return "tax-form-1099b";
  if (slug.includes("paystub") || slug.includes("paycheck")) return "paystub";
  return null;
}

export function DocumentXRay({ blueprintKey }: { blueprintKey: string }) {
  const blueprint = DOCUMENT_BLUEPRINTS[blueprintKey];
  const [selectedId, setSelectedId] = useState<string>(
    blueprint?.fields[0]?.id ?? ""
  );

  if (!blueprint) return null;
  const active =
    blueprint.fields.find((f) => f.id === selectedId) ?? blueprint.fields[0];

  return (
    <section className="rounded-2xl border border-navy/20 bg-paper p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between border-b border-hairline pb-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-brass">
            <FileSearch className="h-3.5 w-3.5" />
            {blueprint.agencySource}
          </div>
          <h2 className="mt-1 font-serif text-xl font-medium text-ink">
            {blueprint.title}
          </h2>
          <p className="text-xs text-slateInk">{blueprint.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Clickable Document Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {blueprint.fields.map((field) => {
            const isSelected = field.id === active.id;
            return (
              <button
                key={field.id}
                type="button"
                onClick={() => setSelectedId(field.id)}
                className={`text-left rounded-xl border p-3.5 transition ${
                  isSelected
                    ? "border-navy bg-navy/5 ring-1 ring-navy/20"
                    : "border-hairline bg-alabaster hover:border-navy/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-paper border border-hairline px-2 py-0.5 font-mono text-[11px] font-semibold text-navy">
                    {field.code}
                  </span>
                  <span className="font-mono text-xs font-medium tabular-nums text-ink">
                    {field.sampleValue}
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-ink">
                  {field.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Field Inspector */}
        <div className="lg:col-span-5 rounded-xl border border-hairline bg-alabaster p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-navy">
                {active.code}
              </span>
              <span className="font-mono text-sm font-semibold tabular-nums text-forest">
                {active.sampleValue}
              </span>
            </div>
            <h3 className="font-serif text-lg font-medium text-ink">
              {active.label}
            </h3>
            <p className="text-xs leading-relaxed text-slateInk">
              {active.meaning}
            </p>
          </div>

          <div className="rounded-lg border border-brass/30 bg-paper p-3 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-brass">
              <Info className="h-3.5 w-3.5" />
              Practical Rule
            </div>
            <p className="mt-1 leading-relaxed text-ink">{active.proTip}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
