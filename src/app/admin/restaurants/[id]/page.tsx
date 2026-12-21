import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminDishToggle } from "@/components/admin-dish-toggle";
import { requireAdmin } from "@/lib/admin";
import { ApiError } from "@/lib/api";
import { getRestaurant } from "@/lib/catalog";
import { isUuid } from "@/lib/ids";

export const metadata: Metadata = { title: "Menu · Admin" };

export default async function AdminMenuPage({
  params,
}: PageProps<"/admin/restaurants/[id]">) {
  const { id } = await params;
  if (!isUuid(id)) {
    notFound();
  }
  await requireAdmin(`/admin/restaurants/${id}`);
  const restaurant = await getRestaurant(id).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  });

  return (
    <main className="page-container flex flex-1 flex-col gap-7 pt-7 pb-18">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/admin" className="hover:text-accent-strong">
          Admin
        </Link>
        <span aria-hidden="true"> / </span>
        <Link href="/admin/restaurants" className="hover:text-accent-strong">
          Restaurants
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="font-semibold text-ink">
          {restaurant.name}
        </span>
      </nav>

      <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
        {restaurant.name}
      </h1>

      {restaurant.menu.map((section) => (
        <section key={section.id} className="flex flex-col gap-3">
          <h2 className="font-display text-xl font-medium tracking-tight">
            {section.name}
          </h2>
          <ul className="flex flex-col gap-2">
            {section.components.map((component) => (
              <li key={component.id}>
                <AdminDishToggle dish={component} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
