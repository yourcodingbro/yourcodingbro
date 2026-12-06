import { SelectOption } from "@/types/common";

/**
 * Budget ranges, set in HUF and converted to EUR at one fixed planning rate (400 HUF/EUR) and rounded.
 * The form shows the visitor's own currency (translation files); this list labels the enquiry email.
 */
export const BUDGET_OPTIONS: SelectOption[] = [
  { value: "under-500k-huf", label: "Under 500 000 HUF (≈ 1,250 EUR)" },
  { value: "500k-2500k-huf", label: "500 000 – 2 500 000 HUF (≈ 1,250 – 6,250 EUR)" },
  { value: "2500k-10m-huf", label: "2 500 000 – 10 000 000 HUF (≈ 6,250 – 25,000 EUR)" },
  { value: "10m-plus-huf", label: "Over 10 000 000 HUF (≈ 25,000 EUR)" },
] as const;
