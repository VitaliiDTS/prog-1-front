"use client";

import { FormAlert } from "@/components/form-alert";
import { setRestaurantOpen } from "@/lib/admin-actions";
import type { RestaurantSummary } from "@/lib/types";
import { useAdminAction } from "@/lib/use-admin-action";

export function AdminOpenButton({
  restaurant,
}: {
  restaurant: RestaurantSummary;
}) {
  const { pending, message, run } = useAdminAction();

  return (
    <>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          run(() =>
            setRestaurantOpen(restaurant.id, !restaurant.acceptingOrders),
          )
        }
        className="min-h-11 rounded-2xl border border-edge bg-white px-4 text-sm font-semibold hover:bg-sand disabled:opacity-60"
      >
        {restaurant.acceptingOrders ? "Pause orders" : "Take orders"}
      </button>
      <FormAlert message={message} />
    </>
  );
}
