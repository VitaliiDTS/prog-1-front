"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { OrderSummary } from "@/components/order-summary";
import { QuantityStepper } from "@/components/quantity-stepper";
import { StorkMessage } from "@/components/stork-message";
import { cartSubtotal } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useCartQuote } from "@/lib/use-cart-quote";

export function CartView() {
  const { cart, ready, setQuantity } = useCart();
  const { quote, message } = useCartQuote(cart);

  if (!ready) {
    return <p className="text-muted">Opening your cart…</p>;
  }

  if (cart === null) {
    return (
      <StorkMessage
        pose="look"
        title="Your cart is empty"
        action={
          <Link
            href="/"
            className="flex min-h-12 items-center rounded-2xl bg-accent px-5.5 font-semibold text-white hover:brightness-110"
          >
            Find a restaurant
          </Link>
        }
      >
        <p>Pick a restaurant and the stork will bring your order.</p>
      </StorkMessage>
    );
  }

  const subtotal = cartSubtotal(cart);
  const standard = quote?.options.find((option) => option.type === "STANDARD");
  const missing = quote === null ? 0 : Number(quote.minOrder) - subtotal;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_21rem] lg:items-start">
      <section
        aria-labelledby="cart-heading"
        className="flex flex-col gap-3 rounded-[24px] bg-white px-5 py-5 shadow-flat sm:px-6"
      >
        <h2
          id="cart-heading"
          className="font-display text-xl font-medium tracking-tight"
        >
          From{" "}
          <Link
            href={`/restaurants/${cart.restaurantId}`}
            className="text-accent-strong"
          >
            {cart.restaurantName}
          </Link>
        </h2>
        <ul className="flex flex-col divide-y divide-line">
          {cart.lines.map((line) => (
            <li
              key={line.componentId}
              className="flex flex-wrap items-center gap-x-4 gap-y-2.5 py-3.5"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <strong className="font-semibold">{line.name}</strong>
                <span className="text-sm text-muted">
                  {formatPrice(line.price)} each
                </span>
                {line.note !== "" && (
                  <span className="text-sm text-muted">“{line.note}”</span>
                )}
              </div>
              <QuantityStepper
                value={line.quantity}
                label={line.name}
                min={0}
                onChange={(value) => setQuantity(line.componentId, value)}
              />
              <span className="w-20 text-right font-semibold tabular-nums">
                {formatPrice(String(Number(line.price) * line.quantity))}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="summary-heading"
        className="flex flex-col gap-4 rounded-[24px] bg-white px-5 py-5 shadow-flat sm:px-6 lg:sticky lg:top-24"
      >
        <h2
          id="summary-heading"
          className="font-display text-xl font-medium tracking-tight"
        >
          Summary
        </h2>
        {message !== undefined && (
          <p
            role="alert"
            className="rounded-2xl bg-blush px-4 py-3 text-sm font-medium"
          >
            {message}
          </p>
        )}
        <OrderSummary
          rows={[
            { label: "Dishes", value: String(subtotal) },
            {
              label: "Standard delivery",
              value: standard?.deliveryFee ?? "0",
            },
            { label: "Service fee", value: standard?.serviceFee ?? "0" },
            ...(standard?.adjustments ?? []).map((adjustment) => ({
              label: adjustment.label,
              value: `-${adjustment.amount}`,
            })),
          ]}
          total={standard?.total ?? String(subtotal)}
        />
        {quote !== null && !quote.isOpen && (
          <p className="rounded-2xl bg-blush px-4 py-3 text-sm font-medium">
            {quote.restaurantName} is closed right now. You can order once it
            opens.
          </p>
        )}
        {missing > 0 && (
          <p className="rounded-2xl bg-sand px-4 py-3 text-sm">
            The minimum order here is {formatPrice(quote?.minOrder ?? "0")}. Add{" "}
            {formatPrice(String(missing))} more to check out.
          </p>
        )}
        {quote !== null && quote.unavailableItems.length > 0 && (
          <p className="rounded-2xl bg-blush px-4 py-3 text-sm font-medium">
            Not available right now: {quote.unavailableItems.join(", ")}.
          </p>
        )}
        <Link
          href="/checkout"
          className="flex min-h-12 items-center justify-center rounded-2xl bg-accent px-5 font-semibold text-white hover:brightness-110"
        >
          Go to checkout
        </Link>
        <Link
          href={`/restaurants/${cart.restaurantId}`}
          className="text-center text-sm font-semibold text-accent-strong"
        >
          Add more dishes
        </Link>
      </section>
    </div>
  );
}
