"use server";

import { revalidatePath } from "next/cache";
import { ApiError, fetchApi } from "./api";
import type { Cart } from "./cart";
import { isCart } from "./cart";
import { DELIVERY_POINT } from "./delivery-point";
import type { PlaceOrderState } from "./order-state";
import { sessionToken } from "./session";
import type {
  CartQuote,
  DeliveryType,
  Order,
  PaymentMethod,
  PlacedOrder,
} from "./types";

const UNREACHABLE = "We can’t reach Leleka right now. Please try again.";

const DELIVERY_TYPES: DeliveryType[] = ["STANDARD", "EXPRESS", "PICKUP"];
const PAYMENT_METHODS: PaymentMethod[] = ["CARD_ONLINE", "CASH"];

function itemsOf(cart: Cart) {
  return cart.lines.map((line) => ({
    componentId: line.componentId,
    quantity: line.quantity,
    note: line.note === "" ? undefined : line.note,
  }));
}

function addressOf(detail: string) {
  const extra = detail.trim();
  return {
    text:
      extra === ""
        ? `${DELIVERY_POINT.name}, ${DELIVERY_POINT.address}`
        : `${DELIVERY_POINT.name}, ${DELIVERY_POINT.address}, ${extra}`,
    lat: DELIVERY_POINT.lat,
    lng: DELIVERY_POINT.lng,
  };
}

function reason(error: unknown): string {
  return error instanceof ApiError ? error.message : UNREACHABLE;
}

export async function quoteCart(
  cart: Cart,
): Promise<{ quote: CartQuote | null; message?: string }> {
  try {
    const quote = await fetchApi<CartQuote>("/orders/quote", {
      method: "POST",
      body: {
        restaurantId: cart.restaurantId,
        items: itemsOf(cart),
        address: addressOf(""),
      },
    });
    return { quote };
  } catch (error) {
    return { quote: null, message: reason(error) };
  }
}

export async function placeOrder(
  state: PlaceOrderState,
  formData: FormData,
): Promise<PlaceOrderState> {
  const attempt = state.attempt + 1;
  const token = await sessionToken();
  if (token === undefined) {
    return { attempt, message: "Sign in to place the order." };
  }

  const raw = formData.get("cart");
  let cart: unknown = null;
  try {
    cart = typeof raw === "string" ? JSON.parse(raw) : null;
  } catch {
    cart = null;
  }
  if (!isCart(cart)) {
    return { attempt, message: "Your cart is empty." };
  }

  const deliveryType = DELIVERY_TYPES.find(
    (type) => type === formData.get("deliveryType"),
  );
  const paymentMethod = PAYMENT_METHODS.find(
    (method) => method === formData.get("paymentMethod"),
  );
  if (deliveryType === undefined || paymentMethod === undefined) {
    return { attempt, message: "Choose how to get the order and how to pay." };
  }

  const detail = String(formData.get("addressDetail") ?? "");
  const comment = String(formData.get("comment") ?? "").trim();

  try {
    const placed = await fetchApi<PlacedOrder>("/orders", {
      method: "POST",
      token,
      body: {
        restaurantId: cart.restaurantId,
        items: itemsOf(cart),
        deliveryType,
        paymentMethod,
        address: deliveryType === "PICKUP" ? undefined : addressOf(detail),
        comment: comment === "" ? undefined : comment,
      },
    });
    return {
      attempt,
      orderId: placed.order.id,
      needsPayment: placed.order.needsPayment,
    };
  } catch (error) {
    return { attempt, message: reason(error) };
  }
}

export async function confirmPayment(
  orderId: string,
  approved: boolean,
): Promise<{ order: Order | null; message?: string }> {
  const token = await sessionToken();
  if (token === undefined) {
    return { order: null, message: "Sign in to confirm the payment." };
  }
  try {
    const order = await fetchApi<Order>(`/orders/${orderId}/payment`, {
      method: "POST",
      token,
      body: { approved },
    });
    revalidatePath(`/orders/${orderId}`);
    return { order };
  } catch (error) {
    return { order: null, message: reason(error) };
  }
}

export async function cancelOrder(
  orderId: string,
): Promise<{ message?: string }> {
  const token = await sessionToken();
  if (token === undefined) {
    return { message: "Sign in to cancel the order." };
  }
  try {
    await fetchApi<Order>(`/orders/${orderId}/cancel`, {
      method: "POST",
      token,
      body: {},
    });
    revalidatePath(`/orders/${orderId}`);
    return {};
  } catch (error) {
    return { message: reason(error) };
  }
}
