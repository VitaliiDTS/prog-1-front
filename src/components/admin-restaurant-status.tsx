import type { RestaurantSummary } from "@/lib/types";

const PILL = "rounded-full px-2.5 py-1 text-[13px] font-semibold";

export function AdminRestaurantStatus({
  restaurant,
}: {
  restaurant: RestaurantSummary;
}) {
  return (
    <span className="flex flex-wrap items-center gap-2">
      {!restaurant.isOpen && restaurant.acceptingOrders && (
        <span className={`${PILL} bg-sand`}>Closed right now</span>
      )}
      <span
        className={`${PILL} ${
          restaurant.acceptingOrders
            ? "bg-mint text-success-strong"
            : "bg-dusk text-ink"
        }`}
      >
        {restaurant.acceptingOrders ? "Taking orders" : "Paused"}
      </span>
    </span>
  );
}
