// Server-safe helper (no "use client") that maps a guide to its Document X-Ray blueprint.
export function resolveDocumentXRayKey(
  slug: string,
  diagramType: string
): string | null {
  if (diagramType === "w2-anatomy" || slug.includes("w-2") || slug.includes("w2")) {
    return "w2-anatomy";
  }
  if (
    diagramType === "loan-estimate-junk-fees" ||
    slug.includes("loan-estimate") ||
    slug.includes("closing-disclosure")
  ) {
    return "loan-estimate-junk-fees";
  }
  if (diagramType === "tax-form-1099b" || slug.includes("1099-b")) {
    return "tax-form-1099b";
  }
  if (slug.includes("paystub") || slug.includes("paycheck")) return "paystub";
  return null;
}
