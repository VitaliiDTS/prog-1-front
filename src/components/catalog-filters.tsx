import Form from "next/form";
import Link from "next/link";
import type { RestaurantFilters } from "@/lib/catalog";
import { formatPriceLevel, PRICE_LEVELS } from "@/lib/format";
import { MAX_SEARCH_LENGTH } from "@/lib/search-params";
import type { Cuisine } from "@/lib/types";

const FIELD_CLASS =
  "rounded-lg border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700";

interface CatalogFiltersProps {
  cuisines: Cuisine[];
  selected: RestaurantFilters;
}

export function CatalogFilters({ cuisines, selected }: CatalogFiltersProps) {
  return (
    <Form action="/" className="flex flex-wrap items-end gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Search
        <input
          name="q"
          type="search"
          defaultValue={selected.q}
          maxLength={MAX_SEARCH_LENGTH}
          placeholder="Restaurant name"
          className={FIELD_CLASS}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Cuisine
        <select
          name="cuisine"
          defaultValue={selected.cuisine ?? ""}
          className={FIELD_CLASS}
        >
          <option value="">Any</option>
          {cuisines.map((cuisine) => (
            <option key={cuisine.id} value={cuisine.slug}>
              {cuisine.name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Price
        <select
          name="priceLevel"
          defaultValue={selected.priceLevel ?? ""}
          className={FIELD_CLASS}
        >
          <option value="">Any</option>
          {PRICE_LEVELS.map((level) => (
            <option key={level} value={level}>
              {formatPriceLevel(level)}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="rounded-lg bg-foreground px-4 py-2 text-background"
      >
        Apply
      </button>
      <Link href="/" className="px-2 py-2 text-sm underline">
        Reset
      </Link>
    </Form>
  );
}
