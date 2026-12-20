import { cache } from "react";
import { ApiError, fetchApi } from "./api";
import { sessionToken } from "./session";
import type { Order } from "./types";

export const getOrders = cache(async (): Promise<Order[]> => {
  const token = await sessionToken();
  if (token === undefined) {
    return [];
  }
  return fetchApi<Order[]>("/orders", { token });
});

export const getOrder = cache(async (id: string): Promise<Order | null> => {
  const token = await sessionToken();
  if (token === undefined) {
    return null;
  }
  try {
    return await fetchApi<Order>(`/orders/${encodeURIComponent(id)}`, {
      token,
    });
  } catch (error) {
    if (error instanceof ApiError && [401, 403, 404].includes(error.status)) {
      return null;
    }
    throw error;
  }
});
