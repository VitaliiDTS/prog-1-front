import { cache } from "react";
import { fetchApi } from "./api";
import { DELIVERY_POINT } from "./delivery-point";
import type { Cuisine, RestaurantDetail, RestaurantSummary } from "./types";

export interface RestaurantFilters {
  cuisine?: string;
  priceLevel?: string;
  q?: string;
  maxEta?: string;
  sort?: "name";
}

const deliveryPoint = { lat: DELIVERY_POINT.lat, lng: DELIVERY_POINT.lng };

export function hasFilters(filters: RestaurantFilters): boolean {
  return Object.values(filters).some((value) => value !== undefined);
}

export function catalogHref(
  filters: RestaurantFilters,
  change: Partial<RestaurantFilters> = {},
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries({ ...filters, ...change })) {
    if (value) {
      params.set(key, value);
    }
  }
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

export function getCuisines(): Promise<Cuisine[]> {
  return fetchApi<Cuisine[]>("/cuisines");
}

export function getRestaurants(
  filters: RestaurantFilters,
): Promise<RestaurantSummary[]> {
  return fetchApi<RestaurantSummary[]>("/restaurants", {
    query: { ...filters, ...deliveryPoint, sort: filters.sort ?? "eta" },
  });
}

export const getRestaurant = cache((id: string): Promise<RestaurantDetail> =>
  fetchApi<RestaurantDetail>(`/restaurants/${encodeURIComponent(id)}`, {
    query: deliveryPoint,
  }),
);
