"use client";

import Link from "next/link";
import { useState } from "react";
import { AdminOpenButton } from "@/components/admin-open-button";
import { AdminRestaurantStatus } from "@/components/admin-restaurant-status";
import { FormAlert } from "@/components/form-alert";
import { setRestaurantHours } from "@/lib/admin-actions";
import type { RestaurantSummary } from "@/lib/types";
import { useAdminAction } from "@/lib/use-admin-action";

export function AdminRestaurantCard({
  restaurant,
}: {
  restaurant: RestaurantSummary;
}) {
  const { pending, message, run } = useAdminAction();
  const [opensAt, setOpensAt] = useState(restaurant.opensAt);
  const [closesAt, setClosesAt] = useState(restaurant.closesAt);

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
        <span className="ml-auto">
          <AdminRestaurantStatus restaurant={restaurant} />
        </span>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <AdminOpenButton restaurant={restaurant} />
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
