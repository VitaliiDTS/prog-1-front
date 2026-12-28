import type { Metadata } from "next";
import Link from "next/link";
import { AdminBreadcrumb } from "@/components/admin-breadcrumb";
import { AdminMenu } from "@/components/admin-menu";
import { AdminOpenButton } from "@/components/admin-open-button";
import { AdminRestaurantStatus } from "@/components/admin-restaurant-status";
import { requireAdmin } from "@/lib/admin";
import { loadRestaurant } from "@/lib/catalog";

export const metadata: Metadata = { title: "Menu · Admin" };

const LINK =
  "flex min-h-11 items-center rounded-2xl border border-edge bg-white px-4 text-sm font-semibold hover:bg-sand";

export default async function AdminMenuPage({
  params,
}: PageProps<"/admin/restaurants/[id]">) {
  const { id } = await params;
  await requireAdmin(`/admin/restaurants/${id}`);
  const restaurant = await loadRestaurant(id);

  return (
    <main className="page-container flex flex-1 flex-col gap-7 pt-7 pb-18">
      <AdminBreadcrumb
        parents={[
          { href: "/admin", label: "Admin" },
          { href: "/admin/restaurants", label: "Restaurants" },
        ]}
        current={restaurant.name}
      />

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
            {restaurant.name}
          </h1>
          <AdminRestaurantStatus restaurant={restaurant} />
        </div>
        <p className="text-muted">
          {restaurant.address} · {restaurant.cuisines.join(", ")}
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <AdminOpenButton restaurant={restaurant} />
          <Link href={`/admin/restaurants/${id}/edit`} className={LINK}>
            Edit the details
          </Link>
          <Link href={`/restaurants/${id}`} className={LINK}>
            See it as a customer
          </Link>
        </div>
      </div>

      <AdminMenu restaurant={restaurant} />
    </main>
  );
}
