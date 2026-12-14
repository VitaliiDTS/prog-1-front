import Link from "next/link";
import { notFound } from "next/navigation";
import { MenuComponentCard } from "@/components/menu-component-card";
import { PriceLevel } from "@/components/price-level";
import { ApiError } from "@/lib/api";
import { getRestaurant } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { isUuid } from "@/lib/ids";

export default async function RestaurantPage({
  params,
}: PageProps<"/restaurants/[id]">) {
  const { id } = await params;
  if (!isUuid(id)) {
    notFound();
  }
  const restaurant = await getRestaurant(id).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  });

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-12">
      <Link href="/" className="text-sm underline">
        All restaurants
      </Link>

      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {restaurant.name}
        </h1>
        {restaurant.description && (
          <p className="text-zinc-600 dark:text-zinc-400">
            {restaurant.description}
          </p>
        )}
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {restaurant.cuisines.join(" · ")} ·{" "}
          <PriceLevel level={restaurant.priceLevel} /> · {restaurant.address}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Ready in about {restaurant.avgPrepMinutes} min · min. order{" "}
          {formatPrice(restaurant.minOrder)}
          {!restaurant.isOpen && " · closed now"}
        </p>
      </header>

      {restaurant.menu.map((section) => (
        <section key={section.id} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">{section.name}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {section.components.map((component) => (
              <MenuComponentCard key={component.id} component={component} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
