const hryvnia = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "UAH",
  currencyDisplay: "narrowSymbol",
});

export function formatPrice(amount: string): string {
  return hryvnia.format(Number(amount));
}

export function formatPriceLevel(level: number): string {
  return "₴".repeat(level);
}
