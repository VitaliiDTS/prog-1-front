import type { Metadata } from "next";
import { AdminBreadcrumb } from "@/components/admin-breadcrumb";
import { AdminRestaurantForm } from "@/components/admin-restaurant-form";
import { requireAdmin } from "@/lib/admin";
import { getCuisines, loadRestaurant } from "@/lib/catalog";

export const metadata: Metadata = { title: "Restaurant details · Admin" };

export default async function EditRestaurantPage({
  params,
}: PageProps<"/admin/restaurants/[id]/edit">) {
  const { id } = await params;
  await requireAdmin(`/admin/restaurants/${id}/edit`);
  const [restaurant, cuisines] = await Promise.all([
    loadRestaurant(id),
    getCuisines(),
  ]);

  return (
    <main className="page-container flex flex-1 flex-col gap-7 pt-7 pb-18">
      <AdminBreadcrumb
        parents={[
          { href: "/admin", label: "Admin" },
          { href: "/admin/restaurants", label: "Restaurants" },
          { href: `/admin/restaurants/${id}`, label: restaurant.name },
        ]}
        current="Details"
      />
      <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
        {restaurant.name}
      </h1>
      <AdminRestaurantForm cuisines={cuisines} restaurant={restaurant} />
    </main>
  );
}
