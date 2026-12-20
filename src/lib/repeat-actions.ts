"use server";

import { ApiError, fetchApi } from "./api";
import type { Cart, CartLine } from "./cart";
import { MAX_QUANTITY } from "./cart";
import { getOrder } from "./orders";
import type { MenuComponent, RestaurantDetail } from "./types";

export interface RepeatedOrder {
  cart: Cart | null;
  message?: string;
}

export async function repeatOrder(orderId: string): Promise<RepeatedOrder> {
  const order = await getOrder(orderId);
  if (order === null) {
    return { cart: null, message: "We can’t find that order any more." };
  }
  let restaurant: RestaurantDetail;
  try {
    restaurant = await fetchApi<RestaurantDetail>(
      `/restaurants/${encodeURIComponent(order.restaurantId)}`,
    );
  } catch (error) {
    return {
      cart: null,
      message:
        error instanceof ApiError
          ? `${order.restaurantName} is not on Leleka any more.`
          : "We can’t reach Leleka right now. Please try again.",
    };
  }

  const menu = new Map<string, MenuComponent>(
    restaurant.menu
      .flatMap((section) => section.components)
      .map((component) => [component.id, component]),
  );
  const lines: CartLine[] = [];
  let missing = 0;
  for (const line of order.lines) {
    const component =
      line.componentId === null ? undefined : menu.get(line.componentId);
    if (component === undefined || !component.available) {
      missing += 1;
      continue;
    }
    lines.push({
      componentId: component.id,
      name: component.name,
      price: component.price,
      quantity: Math.min(MAX_QUANTITY, line.quantity),
      note: line.note,
    });
  }

  if (lines.length === 0) {
    return {
      cart: null,
      message: `Nothing from that order is on the menu at ${restaurant.name} today.`,
    };
  }
  return {
    cart: {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      lines,
    },
    message:
      missing === 0
        ? undefined
        : missing === 1
          ? "One dish is no longer available, so we left it out."
          : `${missing} dishes are no longer available, so we left them out.`,
  };
}
