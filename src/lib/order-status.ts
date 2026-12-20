import type { DeliveryType, OrderStatus } from "./types";

export const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING_PAYMENT: "Waiting for the payment",
  PLACED: "Sent to the restaurant",
  ACCEPTED: "Accepted",
  PREPARING: "Being cooked",
  READY: "Ready",
  DELIVERING: "On the way",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  REJECTED: "Rejected by the restaurant",
};

const DELIVERY_STEPS: OrderStatus[] = [
  "PLACED",
  "ACCEPTED",
  "PREPARING",
  "DELIVERING",
  "DELIVERED",
];

const PICKUP_STEPS: OrderStatus[] = [
  "PLACED",
  "ACCEPTED",
  "PREPARING",
  "READY",
  "DELIVERED",
];

export function statusSteps(deliveryType: DeliveryType): OrderStatus[] {
  return deliveryType === "PICKUP" ? PICKUP_STEPS : DELIVERY_STEPS;
}

export function isClosed(status: OrderStatus): boolean {
  return ["DELIVERED", "CANCELLED", "REJECTED"].includes(status);
}

export function stepLabel(
  status: OrderStatus,
  deliveryType: DeliveryType,
): string {
  if (status === "DELIVERED" && deliveryType === "PICKUP") {
    return "Picked up";
  }
  if (status === "READY") {
    return "Ready to collect";
  }
  return STATUS_LABELS[status];
}
