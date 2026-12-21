import type { Metadata } from "next";
import Link from "next/link";
import { ProfileForm } from "@/components/profile-form";
import { RepeatOrderButton } from "@/components/repeat-order-button";
import { RestaurantCard } from "@/components/restaurant-card";
import { StorkMessage } from "@/components/stork-message";
import { getFavorites } from "@/lib/favorites";
import { getLoyalty } from "@/lib/loyalty";
import { formatDateTime, formatPrice } from "@/lib/format";
import { isClosed, STATUS_LABELS } from "@/lib/order-status";
import { getOrders } from "@/lib/orders";
import { requireUser } from "@/lib/session";
import type { Order } from "@/lib/types";

export const metadata: Metadata = { title: "Your account" };

export default async function AccountPage() {
  const user = await requireUser("/account");
  const [favorites, orders, loyalty] = await Promise.all([
    getFavorites(),
    getOrders(),
    getLoyalty(),
  ]);

  return (
    <main className="page-container flex flex-1 flex-col gap-10 pt-7 pb-18">
      <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
        Your account
      </h1>

      <div className="flex flex-wrap items-start gap-7">
        <section className="flex min-w-0 flex-[1_1_20rem] flex-col gap-3.5">
          <h2 className="font-display text-xl font-medium tracking-tight">
            Profile
          </h2>
          <ProfileForm user={user} />
          {user.role === "admin" && (
            <Link
              href="/admin"
              className="flex min-h-12 items-center justify-center rounded-2xl border border-edge bg-white px-5 font-semibold hover:bg-sand"
            >
              Open the admin panel
            </Link>
          )}
          {loyalty !== null && (
            <Link
              href="/account/loyalty"
              className="flex flex-col gap-1 rounded-[20px] bg-ink px-5 py-5 text-white hover:brightness-110 sm:px-6"
            >
              <span className="text-sm text-[#c9d0df]">
                Points and Leleka Plus
              </span>
              <strong className="font-display text-2xl font-bold">
                {loyalty.points} points
              </strong>
              <span className="text-[15px] text-[#c9d0df]">
                {loyalty.plus
                  ? "Leleka Plus · standard delivery is free"
                  : loyalty.regular
                    ? `Regular customer · −${loyalty.regularDiscountPercent}% on dishes`
                    : `${loyalty.ordersUntilRegular} more delivered orders to become a regular`}
              </span>
            </Link>
          )}
        </section>

        <section className="flex min-w-0 flex-[2_1_26rem] flex-col gap-3.5">
          <h2 className="font-display text-xl font-medium tracking-tight">
            Favourites
          </h2>
          {favorites.length === 0 ? (
            <p className="rounded-[20px] bg-white px-5 py-6 text-muted shadow-flat">
              Tap the heart on a restaurant and it waits for you here.
            </p>
          ) : (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4">
              {favorites.map((restaurant) => (
                <li key={restaurant.id}>
                  <RestaurantCard restaurant={restaurant} favorite />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="flex flex-col gap-3.5">
        <h2 className="font-display text-xl font-medium tracking-tight">
          Your orders
        </h2>
        {orders.length === 0 ? (
          <StorkMessage
            pose="look"
            title="No orders yet"
            action={
              <Link
                href="/"
                className="flex min-h-12 items-center rounded-2xl bg-accent px-5.5 font-semibold text-white hover:brightness-110"
              >
                Find something to eat
              </Link>
            }
          >
            <p>Your orders show up here with everything you ordered.</p>
          </StorkMessage>
        ) : (
          <ul className="flex flex-col gap-3">
            {orders.map((order) => (
              <li key={order.id}>
                <OrderRow order={order} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

function OrderRow({ order }: { order: Order }) {
  const dishes = order.lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <article className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[20px] bg-white px-5 py-4 shadow-flat">
      <div className="flex min-w-0 flex-[1_1_14rem] flex-col gap-0.5">
        <Link
          href={`/orders/${order.id}`}
          className="text-[17px] font-bold tracking-tight hover:text-accent-strong"
        >
          {order.restaurantName}
        </Link>
        <p className="text-sm text-muted">
          {formatDateTime(order.createdAt)} ·{" "}
          {dishes === 1 ? "1 dish" : `${dishes} dishes`} ·{" "}
          {formatPrice(order.total)}
        </p>
      </div>
      <span
        className={`rounded-full px-2.5 py-1 text-[13px] font-semibold ${
          isClosed(order.status) ? "bg-sand" : "bg-ink text-white"
        }`}
      >
        {STATUS_LABELS[order.status]}
      </span>
      <div className="ml-auto flex flex-wrap items-center gap-2.5">
        <RepeatOrderButton orderId={order.id} />
        <Link
          href={`/orders/${order.id}`}
          className="min-h-11 rounded-2xl bg-accent px-4 py-2.5 text-[15px] font-semibold text-white hover:brightness-110"
        >
          Details
        </Link>
      </div>
    </article>
  );
}
