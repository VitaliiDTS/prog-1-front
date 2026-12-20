import { cache } from "react";
import { currentAddress } from "./address";
import { fetchApi } from "./api";
import type { Cuisine, RestaurantDetail, RestaurantSummary } from "./types";

export interface RestaurantFilters {
  cuisine?: string;
  priceLevel?: string;
  q?: string;
  maxEta?: string;
  sort?: "name";
}

async function deliveryPoint() {
  const { lat, lng } = await currentAddress();
  return { lat, lng };
}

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

export async function getRestaurants(
  filters: RestaurantFilters,
): Promise<RestaurantSummary[]> {
  return fetchApi<RestaurantSummary[]>("/restaurants", {
    query: { ...filters, ...(await deliveryPoint()), sort: filters.sort ?? "eta" },
  });
}

export const getRestaurant = cache(
  async (id: string): Promise<RestaurantDetail> =>
    fetchApi<RestaurantDetail>(`/restaurants/${encodeURIComponent(id)}`, {
      query: await deliveryPoint(),
    }),
);
