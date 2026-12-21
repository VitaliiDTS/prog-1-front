"use server";

import { revalidatePath } from "next/cache";
import { ApiError, fetchApi } from "./api";
import { sessionToken } from "./session";
import type { OrderStatus } from "./types";

export interface AdminResult {
  ok: boolean;
  message?: string;
}

async function send(
  path: string,
  method: "POST" | "PATCH",
  body: Record<string, unknown>,
): Promise<AdminResult> {
  const token = await sessionToken();
  if (token === undefined) {
    return { ok: false, message: "Your session has ended. Sign in again." };
  }
  try {
    await fetchApi(path, { method, token, body });
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof ApiError
          ? error.message
          : "We can’t reach Leleka right now. Please try again.",
    };
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function moveOrder(
  orderId: string,
  status: OrderStatus,
): Promise<AdminResult> {
  return send(`/admin/orders/${orderId}/status`, "POST", { status });
}

export async function setRestaurantOpen(
  restaurantId: string,
  isOpen: boolean,
): Promise<AdminResult> {
  return send(`/admin/restaurants/${restaurantId}`, "PATCH", { isOpen });
}

export async function setRestaurantHours(
  restaurantId: string,
  opensAt: string,
  closesAt: string,
): Promise<AdminResult> {
  return send(`/admin/restaurants/${restaurantId}`, "PATCH", {
    opensAt,
    closesAt,
  });
}

export async function setDishAvailable(
  dishId: string,
  available: boolean,
): Promise<AdminResult> {
  return send(`/admin/dishes/${dishId}`, "PATCH", { available });
}
