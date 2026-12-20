import { cache } from "react";
import { currentAddress } from "./address";
import { ApiError, fetchApi } from "./api";
import { sessionToken } from "./session";
import type { RestaurantSummary } from "./types";

export const getFavoriteIds = cache(async (): Promise<string[] | null> => {
  const token = await sessionToken();
  if (token === undefined) {
    return null;
  }
  try {
    return await fetchApi<string[]>("/favorites/ids", { token });
  } catch (error) {
    if (error instanceof ApiError) {
      return null;
    }
    throw error;
  }
});

export const getFavorites = cache(async (): Promise<RestaurantSummary[]> => {
  const token = await sessionToken();
  if (token === undefined) {
    return [];
  }
  const { lat, lng } = await currentAddress();
  try {
    return await fetchApi<RestaurantSummary[]>("/favorites", {
      token,
      query: { lat, lng },
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return [];
    }
    throw error;
  }
});
