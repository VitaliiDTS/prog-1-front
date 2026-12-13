import { ApiStatus } from "@/components/api-status";
import { CatalogFilters } from "@/components/catalog-filters";
import { RestaurantCard } from "@/components/restaurant-card";
import {
  type CatalogFilters as Filters,
  getCuisines,
  getRestaurants,
} from "@/lib/catalog";
import { firstValue } from "@/lib/search-params";

export const dynamic = "force-dynamic";

async function loadCatalog(filters: Filters) {
  try {
    const [cuisines, restaurants] = await Promise.all([
      getCuisines(),
      getRestaurants(filters),
    ]);
    return { cuisines, restaurants };
  } catch {
    return null;
  }
}

export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  const filters: Filters = {
    cuisine: firstValue(params.cuisine),
    priceLevel: firstValue(params.priceLevel),
    q: firstValue(params.q),
  };
  const catalog = await loadCatalog(filters);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Food Delivery</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Order from restaurants across Lviv.
        </p>
      </header>

      {catalog ? (
        <>
          <CatalogFilters cuisines={catalog.cuisines} selected={filters} />
          {catalog.restaurants.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {catalog.restaurants.map((restaurant) => (
                <li key={restaurant.id}>
                  <RestaurantCard restaurant={restaurant} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-zinc-600 dark:text-zinc-400">
              No restaurants match these filters.
            </p>
          )}
        </>
      ) : (
        <p role="alert" className="text-red-600">
          The catalog is unavailable right now.
        </p>
      )}

      <footer className="mt-auto">
        <ApiStatus />
      </footer>
    </main>
  );
}
