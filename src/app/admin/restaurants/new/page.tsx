import type { Metadata } from "next";
import { AdminBreadcrumb } from "@/components/admin-breadcrumb";
import { AdminRestaurantForm } from "@/components/admin-restaurant-form";
import { requireAdmin } from "@/lib/admin";
import { getCuisines } from "@/lib/catalog";

export const metadata: Metadata = { title: "New restaurant · Admin" };

export default async function NewRestaurantPage() {
  await requireAdmin("/admin/restaurants/new");
  const cuisines = await getCuisines();

  return (
    <main className="page-container flex flex-1 flex-col gap-7 pt-7 pb-18">
      <AdminBreadcrumb
        parents={[
          { href: "/admin", label: "Admin" },
          { href: "/admin/restaurants", label: "Restaurants" },
        ]}
        current="New restaurant"
      />
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
          New restaurant
        </h1>
        <p className="text-muted">
          It stays paused until you add the menu and start taking orders.
        </p>
      </div>
      <AdminRestaurantForm cuisines={cuisines} />
    </main>
  );
}
