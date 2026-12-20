import Link from "next/link";
import type { ReactNode } from "react";
import { catalogHref, type RestaurantFilters } from "@/lib/catalog";
import { formatPriceLevel, PRICE_LEVELS, priceLevelName } from "@/lib/format";
import { QUICK_DELIVERY_MINUTES } from "@/lib/search-params";

interface FilterChipsProps {
  filters: RestaurantFilters;
}

export function FilterChips({ filters }: FilterChipsProps) {
  return (
    <nav aria-label="Sort and filter" className="flex flex-wrap gap-2">
      <Chip
        href={catalogHref(filters, { sort: undefined })}
        selected={filters.sort === undefined}
      >
        Fastest first
      </Chip>
      <Chip
        href={catalogHref(filters, { sort: "name" })}
        selected={filters.sort === "name"}
      >
        A–Z
      </Chip>
      <span aria-hidden="true" className="mx-1 w-px self-stretch bg-edge" />
      <Chip
        href={catalogHref(filters, {
          maxEta: filters.maxEta ? undefined : QUICK_DELIVERY_MINUTES,
        })}
        selected={filters.maxEta !== undefined}
      >
        Under {QUICK_DELIVERY_MINUTES} min
      </Chip>
      {PRICE_LEVELS.map(String).map((level) => {
        const selected = filters.priceLevel === level;
        return (
          <Chip
            key={level}
            href={catalogHref(filters, {
              priceLevel: selected ? undefined : level,
            })}
            selected={selected}
          >
            <span aria-hidden="true">{formatPriceLevel(Number(level))}</span>
            <span className="sr-only">{priceLevelName(Number(level))}</span>
          </Chip>
        );
      })}
    </nav>
  );
}

interface ChipProps {
  href: string;
  selected: boolean;
  children: ReactNode;
}

function Chip({ href, selected, children }: ChipProps) {
  return (
    <Link
      href={href}
      aria-current={selected ? "true" : undefined}
      className={`flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
        selected
          ? "border-ink bg-ink text-white"
          : "border-edge bg-white hover:border-muted"
      }`}
    >
      {children}
    </Link>
  );
}
