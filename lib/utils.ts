/** Joins class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const rupee = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 45000 -> "₹45,000"; a missing fee reads "Fee on request". */
export function formatFee(amount: number | null | undefined) {
  return typeof amount === "number" ? rupee.format(amount) : "Fee on request";
}
