import { cache } from "react";
import { ApiError, fetchApi } from "./api";
import { sessionToken } from "./session";
import type { DeliveryPlan } from "./types";

export const getDeliveryPlan = cache(
  async (orderId: string): Promise<DeliveryPlan | null> => {
    const token = await sessionToken();
    if (token === undefined) {
      return null;
    }
    try {
      return await fetchApi<DeliveryPlan>(`/orders/${orderId}/delivery`, {
        token,
      });
    } catch (error) {
      if (error instanceof ApiError) {
        return null;
      }
      throw error;
    }
  },
);
