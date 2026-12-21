"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { FormAlert } from "@/components/form-alert";
import { setRestaurantHours, setRestaurantOpen } from "@/lib/admin-actions";
import type { RestaurantSummary } from "@/lib/types";

export function AdminRestaurantCard({
  restaurant,
}: {
  restaurant: RestaurantSummary;
}) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string>();
  const [opensAt, setOpensAt] = useState(restaurant.opensAt);
  const [closesAt, setClosesAt] = useState(restaurant.closesAt);

  const run = (work: () => Promise<{ ok: boolean; message?: string }>) => {
    setMessage(undefined);
    startTransition(async () => {
      const result = await work();
      setMessage(result.ok ? undefined : result.message);
    });
  };

  return (
    <article className="flex flex-col gap-3 rounded-[20px] bg-white px-5 py-4 shadow-flat">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <Link
          href={`/admin/restaurants/${restaurant.id}`}
          className="font-semibold hover:text-accent-strong"
        >
          {restaurant.name}
        </Link>
        <span className="text-sm text-muted">{restaurant.address}</span>
        <span className="ml-auto flex flex-wrap items-center gap-2">
          {!restaurant.isOpen && restaurant.acceptingOrders && (
            <span className="rounded-full bg-sand px-2.5 py-1 text-[13px] font-semibold">
              Closed right now
            </span>
          )}
          <span
            className={`rounded-full px-2.5 py-1 text-[13px] font-semibold ${
              restaurant.acceptingOrders
                ? "bg-mint text-success-strong"
                : "bg-dusk text-ink"
            }`}
          >
            {restaurant.acceptingOrders ? "Taking orders" : "Paused"}
          </span>
        </span>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            run(() =>
              setRestaurantOpen(restaurant.id, !restaurant.acceptingOrders),
            )
          }
          className="min-h-11 rounded-2xl border border-edge px-4 text-sm font-semibold hover:bg-sand disabled:opacity-60"
        >
          {restaurant.acceptingOrders ? "Pause orders" : "Take orders again"}
        </button>
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Opens
          <input
            type="time"
            value={opensAt}
            onChange={(event) => setOpensAt(event.target.value)}
            className="min-h-11 rounded-2xl border border-edge bg-white px-3 text-base font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Closes
          <input
            type="time"
            value={closesAt}
            onChange={(event) => setClosesAt(event.target.value)}
            className="min-h-11 rounded-2xl border border-edge bg-white px-3 text-base font-normal"
          />
        </label>
        <button
          type="button"
          disabled={
            pending ||
            (opensAt === restaurant.opensAt && closesAt === restaurant.closesAt)
          }
          onClick={() =>
            run(() => setRestaurantHours(restaurant.id, opensAt, closesAt))
          }
          className="min-h-11 rounded-2xl bg-accent px-4 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60"
        >
          Save the hours
        </button>
      </div>
      <FormAlert message={message} />
    </article>
  );
}
