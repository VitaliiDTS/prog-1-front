import { cache } from "react";
import { ApiError, fetchApi } from "./api";
import { sessionToken } from "./session";
import type { RestaurantReviews, Review } from "./types";

export const getRestaurantReviews = cache(
  async (restaurantId: string): Promise<RestaurantReviews> => {
    try {
      return await fetchApi<RestaurantReviews>(
        `/restaurants/${restaurantId}/reviews`,
      );
    } catch (error) {
      if (error instanceof ApiError) {
        return { restaurantId, average: 0, count: 0, reviews: [] };
      }
      throw error;
    }
  },
);

export const getOrderReview = cache(
  async (orderId: string): Promise<Review | null> => {
    const token = await sessionToken();
    if (token === undefined) {
      return null;
    }
    try {
      const { review } = await fetchApi<{ review: Review | null }>(
        `/orders/${orderId}/review`,
        { token },
      );
      return review;
    } catch (error) {
      if (error instanceof ApiError) {
        return null;
      }
      throw error;
    }
  },
);
