"use server";

import { revalidatePath } from "next/cache";
import { fetchApi } from "./api";
import { formProblem } from "./form-errors";
import { sessionToken } from "./session";
import type { ComboDraft, DishDraft, RestaurantDraft } from "./admin-drafts";
import type { OrderStatus } from "./types";

export interface AdminResult {
  ok: boolean;
  id?: string;
  message?: string;
  errors?: Record<string, string>;
}

async function send(
  path: string,
  method: "POST" | "PATCH" | "DELETE",
  body?: object,
): Promise<AdminResult> {
  const token = await sessionToken();
  if (token === undefined) {
    return { ok: false, message: "Your session has ended. Sign in again." };
  }
  let created: { id: string } | undefined;
  try {
    created = await fetchApi<{ id: string } | undefined>(path, {
      method,
      token,
      body,
    });
  } catch (error) {
    const { errors, message } = formProblem(error);
    return {
      ok: false,
      errors,
      message: message ?? "Something in the form needs another look.",
    };
  }
  revalidatePath("/", "layout");
  return { ok: true, id: created?.id };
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

export async function saveRestaurant(
  restaurantId: string | undefined,
  draft: RestaurantDraft,
): Promise<AdminResult> {
  return restaurantId === undefined
    ? send("/admin/restaurants", "POST", draft)
    : send(`/admin/restaurants/${restaurantId}`, "PATCH", draft);
}

export async function deleteRestaurant(
  restaurantId: string,
): Promise<AdminResult> {
  return send(`/admin/restaurants/${restaurantId}`, "DELETE");
}

export async function addSection(
  restaurantId: string,
  name: string,
): Promise<AdminResult> {
  return send(`/admin/restaurants/${restaurantId}/sections`, "POST", { name });
}

export async function renameSection(
  sectionId: string,
  name: string,
): Promise<AdminResult> {
  return send(`/admin/sections/${sectionId}`, "PATCH", { name });
}

export async function deleteSection(sectionId: string): Promise<AdminResult> {
  return send(`/admin/sections/${sectionId}`, "DELETE");
}

export async function addDish(
  restaurantId: string,
  draft: DishDraft | ComboDraft,
): Promise<AdminResult> {
  return send(`/admin/restaurants/${restaurantId}/dishes`, "POST", draft);
}

export async function editDish(
  dishId: string,
  draft: DishDraft | ComboDraft,
): Promise<AdminResult> {
  return send(`/admin/dishes/${dishId}`, "PATCH", draft);
}

export async function deleteDish(dishId: string): Promise<AdminResult> {
  return send(`/admin/dishes/${dishId}`, "DELETE");
}
