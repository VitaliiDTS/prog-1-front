import { fetchApi } from "./api";
import type { Cuisine, RestaurantDetail, RestaurantSummary } from "./types";

export interface RestaurantFilters {
  cuisine?: string;
  priceLevel?: string;
  q?: string;
}

export function getCuisines(): Promise<Cuisine[]> {
  return fetchApi<Cuisine[]>("/cuisines");
}

export function getRestaurants(
  filters: RestaurantFilters,
): Promise<RestaurantSummary[]> {
  return fetchApi<RestaurantSummary[]>("/restaurants", { ...filters });
}

export function getRestaurant(id: string): Promise<RestaurantDetail> {
  return fetchApi<RestaurantDetail>(`/restaurants/${encodeURIComponent(id)}`);
}
