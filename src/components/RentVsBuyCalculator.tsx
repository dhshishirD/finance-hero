"use client";

import { useMemo, useState } from "react";

export function RentVsBuyCalculator() {
  const [homePrice, setHomePrice] = useState(450000);
  const [downPct, setDownPct] = useState(20);
  const [mortgageRate, setMortgageRate] = useState(6.5);
  const [propertyTaxPct, setPropertyTaxPct] = useState(1.2);
  const [maintenancePct, setMaintenancePct] = useState(1.0);
  const [homeAppreciationPct, setHomeAppreciationPct] = useState(3.5);
  const [monthlyRent, setMonthlyRent] = useState(2500);
  const [rentGrowthPct, setRentGrowthPct] = useState(3.0);
  const [investReturnPct, setInvestReturnPct] = useState(8.0);
  const [years, setYears] = useState(10);

  const model = useMemo(() => {
    const downPayment = homePrice * (downPct / 100);
    const closingBuyCost = homePrice * 0.03;
    const initialLoan = homePrice - downPayment;

    const rMonthly = mortgageRate / 100 / 12;
    const nMonths = 360;
    const monthlyPI =
      rMonthly > 0
        ? (initialLoan * (rMonthly * Math.pow(1 + rMonthly, nMonths))) /
          (Math.pow(1 + rMonthly, nMonths) - 1)
        : initialLoan / nMonths;

    let loanBal = initialLoan;
    let currentHomeVal = homePrice;
    let currentRent = monthlyRent;
    let renterPortfolio = downPayment + closingBuyCost;

    let totalBuyerUnrecoverable = closingBuyCost;
    let totalRentPaid = 0;

    for (let y = 1; y <= years; y++) {
      let yearlyInterest = 0;
      for (let m = 0; m < 12; m++) {
        const interest = loanBal * rMonthly;
        const principal = Math.min(loanBal, monthlyPI - interest);
        yearlyInterest += interest;
        loanBal = Math.max(0, loanBal - principal);
      }

      const yearlyTaxAndMaint =
        currentHomeVal * ((propertyTaxPct + maintenancePct) / 100);
      totalBuyerUnrecoverable += yearlyInterest + yearlyTaxAndMaint;

      const buyerAnnualOutflow = monthlyPI * 12 + yearlyTaxAndMaint;
      const renterAnnualOutflow = currentRent * 12;
      totalRentPaid += renterAnnualOutflow;

      // Renter invests the monthly cash-flow difference (if buying costs more)
      const annualDiff = buyerAnnualOutflow - renterAnnualOutflow;
      renterPortfolio = renterPortfolio * (1 + investReturnPct / 100) + annualDiff;

      currentHomeVal *= 1 + homeAppreciationPct / 100;
      currentRent *= 1 + rentGrowthPct / 100;
    }

    const sellingCost = currentHomeVal * 0.06;
    const buyerNetWorth = Math.round(currentHomeVal - loanBal - sellingCost);
    const renterNetWorth = Math.round(renterPortfolio);
    const winner =
      buyerNetWorth > renterNetWorth
        ? "Buying Wins"
        : renterNetWorth > buyerNetWorth
        ? "Rent + Invest Wins"
        : "Tie";

    return {
      monthlyPI: Math.round(monthlyPI),
      buyerNetWorth,
      renterNetWorth,
      diff: Math.abs(buyerNetWorth - renterNetWorth),
      winner,
      totalBuyerUnrecoverable: Math.round(totalBuyerUnrecoverable + sellingCost),
      totalRentPaid: Math.round(totalRentPaid),
    };
  }, [
    homePrice,
    downPct,
    mortgageRate,
    propertyTaxPct,
    maintenancePct,
    homeAppreciationPct,
    monthlyRent,
    rentGrowthPct,
    investReturnPct,
    years,
  ]);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Real Estate &amp; Opportunity Cost
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Rent vs. Buy {years}-Year Net Worth Calculator
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Compares home equity (after 3% buy + 6% sell costs, taxes, and maintenance) against renting and investing the down payment + monthly savings.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <RbField label="Home Price ($)" value={homePrice} step={10000} onChange={setHomePrice} />
          <RbField label="Down Payment (%)" value={downPct} step={5} onChange={setDownPct} />
          <RbField label="Mortgage Rate (%)" value={mortgageRate} step={0.25} onChange={setMortgageRate} />
          <RbField label="Property Tax (%/yr)" value={propertyTaxPct} step={0.1} onChange={setPropertyTaxPct} />
          <RbField label="Maintenance (%/yr)" value={maintenancePct} step={0.25} onChange={setMaintenancePct} />
          <RbField label="Home Appreciation (%)" value={homeAppreciationPct} step={0.5} onChange={setHomeAppreciationPct} />
          <RbField label="Comparable Rent ($/mo)" value={monthlyRent} step={100} onChange={setMonthlyRent} />
          <RbField label="Rent Growth (%/yr)" value={rentGrowthPct} step={0.5} onChange={setRentGrowthPct} />
          <RbField label="Invest Return (%)" value={investReturnPct} step={0.5} onChange={setInvestReturnPct} />
          <RbField label="Horizon (Years)" value={years} step={1} onChange={setYears} />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Buyer Net Equity (Yr {years})
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
                ${model.buyerNetWorth.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
                P&amp;I: ${model.monthlyPI.toLocaleString("en-US")}/mo
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Renter + Invest Portfolio
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
                ${model.renterNetWorth.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[11px] text-mutedInk">
                Invested down payment + diff
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                {years}-Year Verdict
              </p>
              <p className="mt-1 font-serif text-lg font-semibold text-ink">
                {model.winner}
              </p>
              <p className="mt-1 font-mono text-xs tabular-nums text-forest">
                +${model.diff.toLocaleString("en-US")} ahead
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-hairline bg-alabaster p-4 text-xs text-slateInk space-y-1">
            <p>
              <strong className="text-ink">Unrecoverable Buyer Costs (Interest + Tax + Maint + Closing/Selling):</strong>{" "}
              <span className="font-mono tabular-nums text-ink">${model.totalBuyerUnrecoverable.toLocaleString("en-US")}</span>
            </p>
            <p>
              <strong className="text-ink">Total Rent Paid Over {years} Years:</strong>{" "}
              <span className="font-mono tabular-nums text-ink">${model.totalRentPaid.toLocaleString("en-US")}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RbField({
  label,
  value,
  step,
  onChange,
}: {
  label: string;
  value: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slateInk mb-1">{label}</label>
      <input
        type="number"
        value={value}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
      />
    </div>
  );
}
