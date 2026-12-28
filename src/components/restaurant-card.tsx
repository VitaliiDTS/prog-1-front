import Link from "next/link";
import { FavoriteHeart } from "@/components/favorite-heart";
import { FoodArt } from "@/components/food-art";
import { PriceLevel } from "@/components/price-level";
import { Stars } from "@/components/stars";
import { artTint, restaurantArt } from "@/lib/artwork";
import { formatDistance, formatPrice } from "@/lib/format";
import type { RestaurantSummary } from "@/lib/types";

interface RestaurantCardProps {
  restaurant: RestaurantSummary;
  favorite?: boolean;
}

export function RestaurantCard({ restaurant, favorite }: RestaurantCardProps) {
  const art = restaurantArt(restaurant.cuisines);
  const { delivery, isOpen } = restaurant;

  return (
    <div className="relative h-full">
      <Link
        href={`/restaurants/${restaurant.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-card transition-transform hover:-translate-y-0.5"
      >
        <div
          className={`relative flex aspect-[16/10] items-center justify-center ${
            isOpen ? artTint(art) : "bg-dusk"
          }`}
        >
          <FoodArt
            art={art}
            size={116}
            className={isOpen ? undefined : "opacity-55 grayscale-60"}
          />
          {isOpen && delivery?.available && (
            <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[13px] font-bold">
              <ClockIcon />
              {delivery.etaMinutes} min
            </span>
          )}
          {!isOpen && (
            <span className="absolute bottom-3 left-3 rounded-full bg-ink px-2.5 py-1 text-[13px] font-semibold text-white">
              {restaurant.acceptingOrders
                ? `Opens at ${restaurant.opensAt}`
                : "Not taking orders"}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1 px-4 pt-3.5 pb-4">
          <h3 className="text-[17px] font-bold tracking-tight group-hover:text-accent-strong">
            {restaurant.name}
          </h3>
          <p className="text-sm text-muted">
            {restaurant.cuisines.join(" · ")} ·{" "}
            <PriceLevel level={restaurant.priceLevel} />
          </p>
          {restaurant.rating.count > 0 && (
            <p className="flex items-center gap-1.5 text-sm">
              <Stars rating={restaurant.rating.average} size={14} />
              <span className="font-semibold">{restaurant.rating.average}</span>
              <span className="text-muted">({restaurant.rating.count})</span>
            </p>
          )}
          <p className="mt-auto pt-1 text-[13px]">{deliveryLine(restaurant)}</p>
        </div>
      </Link>
      {favorite !== undefined && (
        <FavoriteHeart
          restaurantId={restaurant.id}
          restaurantName={restaurant.name}
          favorite={favorite}
          className="absolute top-3 right-3 shadow-flat"
        />
      )}
    </div>
  );
}

function deliveryLine({ delivery, isOpen, minOrder }: RestaurantSummary) {
  const minimum = `Min. ${formatPrice(minOrder)}`;
  if (!delivery) {
    return minimum;
  }
  const distance = formatDistance(delivery.distanceKm);
  if (isOpen && !delivery.available) {
    return `Too far to deliver · ${distance}`;
  }
  return `Delivery ${formatPrice(delivery.fee)} · ${minimum} · ${distance}`;
}

function ClockIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      aria-hidden="true"
      className="text-accent"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
