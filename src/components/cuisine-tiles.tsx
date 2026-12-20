import Link from "next/link";
import { FoodArt } from "@/components/food-art";
import { cuisineArt } from "@/lib/artwork";
import { catalogHref, type RestaurantFilters } from "@/lib/catalog";
import type { Cuisine } from "@/lib/types";

interface CuisineTilesProps {
  cuisines: Cuisine[];
  filters: RestaurantFilters;
}

export function CuisineTiles({ cuisines, filters }: CuisineTilesProps) {
  return (
    <section aria-labelledby="cuisines-heading" className="flex flex-col gap-4">
      <h2
        id="cuisines-heading"
        className="font-display text-[22px] font-medium tracking-tight"
      >
        Cuisines
      </h2>
      <ul className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pt-1 pr-10 pb-3 [mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)]">
        {cuisines.map((cuisine) => {
          const selected = filters.cuisine === cuisine.slug;
          return (
            <li key={cuisine.id} className="shrink-0 snap-start">
              <Link
                href={catalogHref(filters, {
                  cuisine: selected ? undefined : cuisine.slug,
                })}
                aria-current={selected ? "true" : undefined}
                className={`flex w-26 flex-col items-center gap-1 rounded-[18px] px-1.5 pt-2 pb-3 text-sm font-semibold transition-colors ${
                  selected ? "bg-ink text-white" : "bg-sand hover:bg-edge"
                }`}
              >
                <FoodArt art={cuisineArt(cuisine.slug) ?? "bowl"} size={72} />
                {cuisine.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
