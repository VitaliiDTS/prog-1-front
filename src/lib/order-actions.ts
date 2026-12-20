"use server";

import { revalidatePath } from "next/cache";
import { ApiError, fetchApi } from "./api";
import type { Cart } from "./cart";
import { isCart } from "./cart";
import { addressLine, currentAddress } from "./address";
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

async function addressOf(detail: string) {
  const place = await currentAddress();
  const extra = detail.trim();
  const line = addressLine(place);
  return {
    text: extra === "" ? line : `${line}, ${extra}`,
    lat: place.lat,
    lng: place.lng,
  };
}

function reason(error: unknown): string {
  return error instanceof ApiError ? error.message : UNREACHABLE;
}

export async function quoteCart(
  cart: Cart,
  usePoints = 0,
): Promise<{ quote: CartQuote | null; message?: string }> {
  try {
    const quote = await fetchApi<CartQuote>("/orders/quote", {
      method: "POST",
      token: await sessionToken(),
      body: {
        restaurantId: cart.restaurantId,
        items: itemsOf(cart),
        address: await addressOf(""),
        usePoints,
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
  const usePoints = Number(formData.get("usePoints") ?? 0);

  try {
    const placed = await fetchApi<PlacedOrder>("/orders", {
      method: "POST",
      token,
      body: {
        restaurantId: cart.restaurantId,
        items: itemsOf(cart),
        deliveryType,
        paymentMethod,
        address:
          deliveryType === "PICKUP" ? undefined : await addressOf(detail),
        comment: comment === "" ? undefined : comment,
        usePoints: Number.isInteger(usePoints) && usePoints > 0 ? usePoints : 0,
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
