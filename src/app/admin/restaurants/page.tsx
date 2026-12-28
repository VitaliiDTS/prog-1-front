import type { Metadata } from "next";
import Link from "next/link";
import { AdminBreadcrumb } from "@/components/admin-breadcrumb";
import { AdminRestaurantCard } from "@/components/admin-restaurant-card";
import { requireAdmin } from "@/lib/admin";
import { getRestaurants } from "@/lib/catalog";

export const metadata: Metadata = { title: "Restaurants · Admin" };

export default async function AdminRestaurantsPage() {
  await requireAdmin("/admin/restaurants");
  const restaurants = await getRestaurants({ sort: "name" });

  return (
    <main className="page-container flex flex-1 flex-col gap-7 pt-7 pb-18">
      <AdminBreadcrumb
        parents={[{ href: "/admin", label: "Admin" }]}
        current="Restaurants"
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
          Restaurants
        </h1>
        <Link
          href="/admin/restaurants/new"
          className="flex min-h-12 items-center rounded-2xl bg-accent px-5 font-semibold text-white hover:brightness-110"
        >
          Add a restaurant
        </Link>
      </div>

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
