import Form from "next/form";
import Link from "next/link";
import type { CatalogFilters as Filters } from "@/lib/catalog";
import { formatPriceLevel } from "@/lib/format";
import type { Cuisine } from "@/lib/types";

const PRICE_LEVELS = [1, 2, 3];

const fieldClass =
  "rounded-lg border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700";

interface CatalogFiltersProps {
  cuisines: Cuisine[];
  selected: Filters;
}

export function CatalogFilters({ cuisines, selected }: CatalogFiltersProps) {
  return (
    <Form action="/" className="flex flex-wrap items-end gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Search
        <input
          name="q"
          defaultValue={selected.q}
          placeholder="Restaurant name"
          className={fieldClass}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Cuisine
        <select
          name="cuisine"
          defaultValue={selected.cuisine ?? ""}
          className={fieldClass}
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
          className={fieldClass}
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
