import type { Metadata } from "next";
import Link from "next/link";
import { AdminRestaurantCard } from "@/components/admin-restaurant-card";
import { requireAdmin } from "@/lib/admin";
import { getRestaurants } from "@/lib/catalog";

export const metadata: Metadata = { title: "Restaurants · Admin" };

export default async function AdminRestaurantsPage() {
  await requireAdmin("/admin/restaurants");
  const restaurants = await getRestaurants({});

  return (
    <main className="page-container flex flex-1 flex-col gap-7 pt-7 pb-18">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/admin" className="hover:text-accent-strong">
          Admin
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="font-semibold text-ink">
          Restaurants
        </span>
      </nav>

      <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
        Restaurants
      </h1>

      <ul className="flex flex-col gap-2">
        {restaurants.map((restaurant) => (
          <li key={restaurant.id}>
            <AdminRestaurantCard restaurant={restaurant} />
          </li>
        ))}
      </ul>
    </main>
  );
}
