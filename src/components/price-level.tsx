import { formatPriceLevel, PRICE_LEVELS } from "@/lib/format";

interface PriceLevelProps {
  level: number;
}

export function PriceLevel({ level }: PriceLevelProps) {
  return (
    <span>
      <span aria-hidden="true">{formatPriceLevel(level)}</span>
      <span className="sr-only">
        Price level {level} of {PRICE_LEVELS.length}
      </span>
    </span>
  );
}
