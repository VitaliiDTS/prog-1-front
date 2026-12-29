import type { DeliveryType } from "./types";

export const MAX_QUANTITY = 20;
export const MAX_NOTE_LENGTH = 200;

export interface CartLine {
  componentId: string;
  name: string;
  price: string;
  quantity: number;
  note: string;
}

export interface Cart {
  restaurantId: string;
  restaurantName: string;
  lines: CartLine[];
}

export const DELIVERY_LABELS: Record<DeliveryType, string> = {
  STANDARD: "Standard delivery",
  EXPRESS: "Express delivery",
  PICKUP: "Pick it up yourself",
};

export const DELIVERY_NOTES: Record<DeliveryType, string> = {
  STANDARD: "A courier brings it from the shared queue",
  EXPRESS: "A courier is assigned first, so it skips the queue",
  PICKUP: "Ready at the restaurant, nothing to pay for delivery",
};

export function cashLabel(deliveryType: DeliveryType): string {
  return deliveryType === "PICKUP" ? "Cash at pickup" : "Cash on delivery";
}

export function cartCount(cart: Cart | null): number {
  return cart === null
    ? 0
    : cart.lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function cartSubtotal(cart: Cart | null): number {
  return cart === null
    ? 0
    : cart.lines.reduce(
        (sum, line) => sum + Number(line.price) * line.quantity,
        0,
      );
}

export function isCart(value: unknown): value is Cart {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const cart = value as Partial<Cart>;
  return (
    typeof cart.restaurantId === "string" &&
    typeof cart.restaurantName === "string" &&
    Array.isArray(cart.lines) &&
    cart.lines.every(
      (line: Partial<CartLine>) =>
        typeof line.componentId === "string" &&
        typeof line.name === "string" &&
        typeof line.price === "string" &&
        typeof line.note === "string" &&
        Number.isInteger(line.quantity) &&
        (line.quantity ?? 0) > 0,
    )
  );
}
