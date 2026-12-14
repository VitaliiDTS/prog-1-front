import Link from "next/link";
import { PriceLevel } from "@/components/price-level";
import { formatPrice } from "@/lib/format";
import type { RestaurantSummary } from "@/lib/types";

interface RestaurantCardProps {
  restaurant: RestaurantSummary;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link
      href={`/restaurants/${restaurant.id}`}
      className="flex h-full flex-col gap-2 rounded-2xl border border-zinc-200 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{restaurant.name}</h2>
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          <PriceLevel level={restaurant.priceLevel} />
        </span>
      </div>
      {restaurant.description && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {restaurant.description}
        </p>
      )}
      <p className="mt-auto text-sm text-zinc-600 dark:text-zinc-400">
        {restaurant.cuisines.join(" · ")} · {restaurant.avgPrepMinutes} min ·
        min. order {formatPrice(restaurant.minOrder)}
      </p>
      {!restaurant.isOpen && (
        <p className="text-sm font-medium text-red-700 dark:text-red-400">
          Closed now
        </p>
      )}
    </Link>
  );
}
