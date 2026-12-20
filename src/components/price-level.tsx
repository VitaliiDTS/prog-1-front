import { formatPriceLevel, priceLevelName } from "@/lib/format";

interface PriceLevelProps {
  level: number;
}

export function PriceLevel({ level }: PriceLevelProps) {
  return (
    <span>
      <span aria-hidden="true">{formatPriceLevel(level)}</span>
      <span className="sr-only">{priceLevelName(level)}</span>
    </span>
  );
}
