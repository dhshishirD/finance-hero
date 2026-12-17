export interface UsStateTaxProfile {
  slug: string;
  name: string;
  abbr: string;
  topIncomeTaxRatePct: number;
  effectiveAt100kPct: number;
  taxStructure: "No State Income Tax" | "Flat Rate" | "Progressive Brackets";
  highlight: string;
}

export const US_STATES: UsStateTaxProfile[] = [
  { slug: "alabama", name: "Alabama", abbr: "AL", topIncomeTaxRatePct: 5.0, effectiveAt100kPct: 4.3, taxStructure: "Progressive Brackets", highlight: "Allows partial federal tax deduction on state returns; T-Bills remain state-tax-exempt." },
  { slug: "alaska", name: "Alaska", abbr: "AK", topIncomeTaxRatePct: 0, effectiveAt100kPct: 0, taxStructure: "No State Income Tax", highlight: "0% state wage and interest income tax; HYSA and T-Bills face only federal tax." },
  { slug: "arizona", name: "Arizona", abbr: "AZ", topIncomeTaxRatePct: 2.5, effectiveAt100kPct: 2.5, taxStructure: "Flat Rate", highlight: "Low 2.5% flat income tax; US Treasury Bills are exempt from the 2.5% state tax." },
  { slug: "arkansas", name: "Arkansas", abbr: "AR", topIncomeTaxRatePct: 3.9, effectiveAt100kPct: 3.4, taxStructure: "Progressive Brackets", highlight: "Top rate recently lowered to 3.9%; T-Bills avoid state interest taxation." },
  { slug: "california", name: "California", abbr: "CA", topIncomeTaxRatePct: 13.3, effectiveAt100kPct: 6.2, taxStructure: "Progressive Brackets", highlight: "High state brackets make US Treasury Bills dramatically more tax-efficient than HYSAs." },
  { slug: "colorado", name: "Colorado", abbr: "CO", topIncomeTaxRatePct: 4.4, effectiveAt100kPct: 4.4, taxStructure: "Flat Rate", highlight: "4.4% flat income tax applies to HYSA interest, while T-Bill interest is state-exempt." },
  { slug: "connecticut", name: "Connecticut", abbr: "CT", topIncomeTaxRatePct: 6.99, effectiveAt100kPct: 5.2, taxStructure: "Progressive Brackets", highlight: "Progressive brackets up to 6.99%; T-Bills shield cash yields from state tax." },
  { slug: "delaware", name: "Delaware", abbr: "DE", topIncomeTaxRatePct: 6.6, effectiveAt100kPct: 4.9, taxStructure: "Progressive Brackets", highlight: "No state sales tax, but 6.6% top income tax applies to savings interest (not T-Bills)." },
  { slug: "florida", name: "Florida", abbr: "FL", topIncomeTaxRatePct: 0, effectiveAt100kPct: 0, taxStructure: "No State Income Tax", highlight: "0% state income tax on wages, capital gains, and interest." },
  { slug: "georgia", name: "Georgia", abbr: "GA", topIncomeTaxRatePct: 5.39, effectiveAt100kPct: 5.1, taxStructure: "Flat Rate", highlight: "Transitioned to a flat income tax; US Treasury interest stays exempt at the state level." },
  { slug: "hawaii", name: "Hawaii", abbr: "HI", topIncomeTaxRatePct: 11.0, effectiveAt100kPct: 7.4, taxStructure: "Progressive Brackets", highlight: "One of the steepest state brackets; T-Bills provide major after-tax yield savings." },
  { slug: "idaho", name: "Idaho", abbr: "ID", topIncomeTaxRatePct: 5.695, effectiveAt100kPct: 5.3, taxStructure: "Flat Rate", highlight: "Flat tax applies to wages and HYSA interest; T-Bills are exempt under federal law." },
  { slug: "illinois", name: "Illinois", abbr: "IL", topIncomeTaxRatePct: 4.95, effectiveAt100kPct: 4.95, taxStructure: "Flat Rate", highlight: "4.95% flat rate on taxable income including HYSA interest; T-Bills save 4.95% of yield." },
  { slug: "indiana", name: "Indiana", abbr: "IN", topIncomeTaxRatePct: 3.05, effectiveAt100kPct: 3.05, taxStructure: "Flat Rate", highlight: "Low state flat tax plus county income taxes; T-Bills are exempt from both." },
  { slug: "iowa", name: "Iowa", abbr: "IA", topIncomeTaxRatePct: 3.8, effectiveAt100kPct: 3.8, taxStructure: "Flat Rate", highlight: "Recently moved to a 3.8% flat tax; T-Bill interest remains exempt from state tax." },
  { slug: "kansas", name: "Kansas", abbr: "KS", topIncomeTaxRatePct: 5.58, effectiveAt100kPct: 4.9, taxStructure: "Progressive Brackets", highlight: "Top bracket reaches 5.58%; Treasury Bills avoid Kansas state income tax." },
  { slug: "kentucky", name: "Kentucky", abbr: "KY", topIncomeTaxRatePct: 4.0, effectiveAt100kPct: 4.0, taxStructure: "Flat Rate", highlight: "4.0% flat state income tax; T-Bills preserve 100% of yield from state withholding." },
  { slug: "louisiana", name: "Louisiana", abbr: "LA", topIncomeTaxRatePct: 3.0, effectiveAt100kPct: 3.0, taxStructure: "Flat Rate", highlight: "Moved to a 3.0% flat individual income tax; T-Bills remain state-tax-exempt." },
  { slug: "maine", name: "Maine", abbr: "ME", topIncomeTaxRatePct: 7.15, effectiveAt100kPct: 6.1, taxStructure: "Progressive Brackets", highlight: "7.15% top bracket hits HYSA interest; T-Bills keep that yield in your pocket." },
  { slug: "maryland", name: "Maryland", abbr: "MD", topIncomeTaxRatePct: 5.75, effectiveAt100kPct: 4.9, taxStructure: "Progressive Brackets", highlight: "Plus local county piggyback taxes (~2.25%–3.2%); T-Bills avoid both state and county tax." },
  { slug: "massachusetts", name: "Massachusetts", abbr: "MA", topIncomeTaxRatePct: 9.0, effectiveAt100kPct: 5.0, taxStructure: "Flat Rate", highlight: "5.0% base flat tax (plus 4% surtax above $1M); T-Bills are exempt from MA tax." },
  { slug: "michigan", name: "Michigan", abbr: "MI", topIncomeTaxRatePct: 4.25, effectiveAt100kPct: 4.25, taxStructure: "Flat Rate", highlight: "4.25% flat state rate; Treasury Bills bypass Michigan income tax legally." },
  { slug: "minnesota", name: "Minnesota", abbr: "MN", topIncomeTaxRatePct: 9.85, effectiveAt100kPct: 6.6, taxStructure: "Progressive Brackets", highlight: "High top brackets (up to 9.85%) make T-Bills strongly superior to HYSAs for cash." },
  { slug: "mississippi", name: "Mississippi", abbr: "MS", topIncomeTaxRatePct: 4.4, effectiveAt100kPct: 3.8, taxStructure: "Flat Rate", highlight: "Flat rate phasing down; US Treasury interest remains exempt from Mississippi tax." },
  { slug: "missouri", name: "Missouri", abbr: "MO", topIncomeTaxRatePct: 4.7, effectiveAt100kPct: 4.1, taxStructure: "Progressive Brackets", highlight: "Top rate 4.7%; T-Bill interest is exempt from Missouri state income tax." },
  { slug: "montana", name: "Montana", abbr: "MT", topIncomeTaxRatePct: 5.9, effectiveAt100kPct: 5.1, taxStructure: "Progressive Brackets", highlight: "No sales tax, 5.9% top income tax; T-Bills remain state-tax-free." },
  { slug: "nebraska", name: "Nebraska", abbr: "NE", topIncomeTaxRatePct: 5.2, effectiveAt100kPct: 4.5, taxStructure: "Progressive Brackets", highlight: "Gradually lowering top rate; Treasury Bills avoid state interest taxation." },
  { slug: "nevada", name: "Nevada", abbr: "NV", topIncomeTaxRatePct: 0, effectiveAt100kPct: 0, taxStructure: "No State Income Tax", highlight: "0% state income tax on wages and investment interest." },
  { slug: "new-hampshire", name: "New Hampshire", abbr: "NH", topIncomeTaxRatePct: 0, effectiveAt100kPct: 0, taxStructure: "No State Income Tax", highlight: "0% tax on earned wages and interest/dividends (repealed effective 2025)." },
  { slug: "new-jersey", name: "New Jersey", abbr: "NJ", topIncomeTaxRatePct: 10.75, effectiveAt100kPct: 4.8, taxStructure: "Progressive Brackets", highlight: "Steep upper brackets up to 10.75%; T-Bills give NJ savers a clear after-tax edge." },
  { slug: "new-mexico", name: "New Mexico", abbr: "NM", topIncomeTaxRatePct: 5.9, effectiveAt100kPct: 4.6, taxStructure: "Progressive Brackets", highlight: "Top rate 5.9%; US Treasury Bills are exempt from New Mexico income tax." },
  { slug: "new-york", name: "New York", abbr: "NY", topIncomeTaxRatePct: 10.9, effectiveAt100kPct: 5.9, taxStructure: "Progressive Brackets", highlight: "Combined NY State + NYC taxes can exceed 14%; T-Bills are exempt from both." },
  { slug: "north-carolina", name: "North Carolina", abbr: "NC", topIncomeTaxRatePct: 4.25, effectiveAt100kPct: 4.25, taxStructure: "Flat Rate", highlight: "4.25% flat tax rate; T-Bills save 4.25% on cash interest versus HYSAs." },
  { slug: "north-dakota", name: "North Dakota", abbr: "ND", topIncomeTaxRatePct: 2.5, effectiveAt100kPct: 1.9, taxStructure: "Progressive Brackets", highlight: "Very low state brackets; T-Bills still exempt from state interest tax." },
  { slug: "ohio", name: "Ohio", abbr: "OH", topIncomeTaxRatePct: 3.5, effectiveAt100kPct: 2.7, taxStructure: "Progressive Brackets", highlight: "Low state brackets (note municipal city taxes on wages); T-Bills remain exempt." },
  { slug: "oklahoma", name: "Oklahoma", abbr: "OK", topIncomeTaxRatePct: 4.75, effectiveAt100kPct: 4.3, taxStructure: "Progressive Brackets", highlight: "Top bracket 4.75%; Treasury Bills are exempt from Oklahoma state tax." },
  { slug: "oregon", name: "Oregon", abbr: "OR", topIncomeTaxRatePct: 9.9, effectiveAt100kPct: 8.2, taxStructure: "Progressive Brackets", highlight: "No sales tax, but very high 8.75%–9.9% income tax—making T-Bills essential for cash." },
  { slug: "pennsylvania", name: "Pennsylvania", abbr: "PA", topIncomeTaxRatePct: 3.07, effectiveAt100kPct: 3.07, taxStructure: "Flat Rate", highlight: "3.07% flat state tax (note PA does not allow 401(k) pre-tax deductions from PA tax)." },
  { slug: "rhode-island", name: "Rhode Island", abbr: "RI", topIncomeTaxRatePct: 5.99, effectiveAt100kPct: 4.4, taxStructure: "Progressive Brackets", highlight: "Progressive brackets up to 5.99%; T-Bills shield interest from RI state tax." },
  { slug: "south-carolina", name: "South Carolina", abbr: "SC", topIncomeTaxRatePct: 6.2, effectiveAt100kPct: 5.3, taxStructure: "Progressive Brackets", highlight: "Top rate 6.2%; T-Bills avoid South Carolina state income tax on interest." },
  { slug: "south-dakota", name: "South Dakota", abbr: "SD", topIncomeTaxRatePct: 0, effectiveAt100kPct: 0, taxStructure: "No State Income Tax", highlight: "0% state income tax on salaries, capital gains, and savings interest." },
  { slug: "tennessee", name: "Tennessee", abbr: "TN", topIncomeTaxRatePct: 0, effectiveAt100kPct: 0, taxStructure: "No State Income Tax", highlight: "0% state income tax on wages and interest." },
  { slug: "texas", name: "Texas", abbr: "TX", topIncomeTaxRatePct: 0, effectiveAt100kPct: 0, taxStructure: "No State Income Tax", highlight: "0% state income tax (constitutionally barred); focus on federal tax & 401(k)/HSA." },
  { slug: "utah", name: "Utah", abbr: "UT", topIncomeTaxRatePct: 4.55, effectiveAt100kPct: 4.55, taxStructure: "Flat Rate", highlight: "4.55% flat tax rate; T-Bills save 4.55% of interest compared to HYSAs." },
  { slug: "vermont", name: "Vermont", abbr: "VT", topIncomeTaxRatePct: 8.75, effectiveAt100kPct: 5.8, taxStructure: "Progressive Brackets", highlight: "Top rate 8.75%; US Treasury Bills avoid Vermont state income tax." },
  { slug: "virginia", name: "Virginia", abbr: "VA", topIncomeTaxRatePct: 5.75, effectiveAt100kPct: 5.1, taxStructure: "Progressive Brackets", highlight: "5.75% top rate starts at just $17,000 of taxable income; T-Bills save 5.75% on cash." },
  { slug: "washington", name: "Washington", abbr: "WA", topIncomeTaxRatePct: 0, effectiveAt100kPct: 0, taxStructure: "No State Income Tax", highlight: "0% state tax on wages and interest (separate 7% tax applies only to high LTCG >$270k)." },
  { slug: "west-virginia", name: "West Virginia", abbr: "WV", topIncomeTaxRatePct: 4.82, effectiveAt100kPct: 4.2, taxStructure: "Progressive Brackets", highlight: "Top rate lowered to 4.82%; T-Bills remain exempt from West Virginia income tax." },
  { slug: "wisconsin", name: "Wisconsin", abbr: "WI", topIncomeTaxRatePct: 7.65, effectiveAt100kPct: 5.3, taxStructure: "Progressive Brackets", highlight: "Up to 7.65% state tax on HYSA interest; T-Bills avoid Wisconsin state tax." },
  { slug: "wyoming", name: "Wyoming", abbr: "WY", topIncomeTaxRatePct: 0, effectiveAt100kPct: 0, taxStructure: "No State Income Tax", highlight: "0% state income tax on wages, retirement, and savings interest." },
  { slug: "washington-dc", name: "District of Columbia", abbr: "DC", topIncomeTaxRatePct: 10.75, effectiveAt100kPct: 7.1, taxStructure: "Progressive Brackets", highlight: "High DC brackets up to 10.75%; US Treasury Bills are exempt from DC income tax." },
];

export function getStateBySlug(slug: string): UsStateTaxProfile | undefined {
  return US_STATES.find((s) => s.slug === slug);
}
