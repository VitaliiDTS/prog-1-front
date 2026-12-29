"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useActionState, useEffect, useState, type ReactNode } from "react";
import { useCart } from "@/components/cart-provider";
import { ChoiceCards } from "@/components/choice-cards";
import { FormAlert } from "@/components/form-alert";
import { OrderSummary } from "@/components/order-summary";
import { StorkMessage } from "@/components/stork-message";
import { SubmitButton } from "@/components/submit-button";
import {
  cartSubtotal,
  cashLabel,
  DELIVERY_LABELS,
  DELIVERY_NOTES,
} from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { placeOrder } from "@/lib/order-actions";
import { emptyPlaceOrderState } from "@/lib/order-state";
import type { DeliveryType, PaymentMethod, User } from "@/lib/types";
import { useCartQuote } from "@/lib/use-cart-quote";

const WHOLE_BALANCE = 100000;

interface CheckoutFormProps {
  user: User;
  address: string;
}

export function CheckoutForm({ user, address }: CheckoutFormProps) {
  const router = useRouter();
  const { cart, ready, clear } = useCart();
  const [spendPoints, setSpendPoints] = useState(false);
  const { quote, message, loading } = useCartQuote(
    cart,
    spendPoints ? WHOLE_BALANCE : 0,
  );
  const [state, action, pending] = useActionState(
    placeOrder,
    emptyPlaceOrderState,
  );
  const [deliveryType, setDeliveryType] = useState<DeliveryType>("STANDARD");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("CARD_ONLINE");

  useEffect(() => {
    if (state.orderId === undefined) {
      return;
    }
    clear();
    if (state.payUrl !== undefined) {
      window.location.assign(state.payUrl);
      return;
    }
    router.replace(`/orders/${state.orderId}`);
  }, [state, clear, router]);

  if (!ready || (cart !== null && loading && quote === null)) {
    return <p className="text-muted">Working out the price…</p>;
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
        <p>There is nothing to check out yet.</p>
      </StorkMessage>
    );
  }

  const chosen = quote?.options.find((option) => option.type === deliveryType);
  const subtotal = cartSubtotal(cart);
  const points = quote?.loyalty.points ?? 0;
  const pointsUsed = chosen?.pointsUsed ?? 0;
  const blocked =
    loading ||
    quote === null ||
    !quote.isOpen ||
    quote.belowMinimum ||
    quote.unavailableItems.length > 0 ||
    chosen === undefined ||
    !chosen.available;

  return (
    <form
      action={action}
      className="grid gap-5 lg:grid-cols-[1fr_21rem] lg:items-start"
    >
      <input type="hidden" name="cart" value={JSON.stringify(cart)} />
      <input type="hidden" name="deliveryType" value={deliveryType} />
      <input type="hidden" name="paymentMethod" value={paymentMethod} />

      <div className="flex flex-col gap-5">
        <Section title="1. Where to">
          <ChoiceCards
            name="delivery"
            legend="How do you want the order"
            value={deliveryType}
            onChange={setDeliveryType}
            choices={(quote?.options ?? []).map((option) => ({
              value: option.type,
              label: DELIVERY_LABELS[option.type],
              note:
                option.unavailableReason ??
                `${formatPrice(option.deliveryFee)} · about ${option.etaMinutes} min · ${DELIVERY_NOTES[option.type]}`,
              disabled: !option.available,
            }))}
          />
          {deliveryType === "PICKUP" ? (
            <p className="rounded-2xl bg-sand px-4 py-3 text-sm">
              Pick the order up at {cart.restaurantName}.
            </p>
          ) : (
            <>
              <p className="rounded-2xl bg-sand px-4 py-3 text-sm">
                {address}. Change it in the header if the courier should go
                somewhere else.
              </p>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold">
                  Entrance, floor, flat
                  <span className="ml-1.5 font-normal text-muted">
                    optional
                  </span>
                </span>
                <input
                  name="addressDetail"
                  maxLength={120}
                  placeholder="Main building, 2nd floor"
                  className="min-h-12 rounded-2xl border border-edge bg-white px-4 text-base"
                />
              </label>
            </>
          )}
        </Section>

        <Section title="2. When">
          <p className="rounded-2xl bg-sand px-4 py-3 text-sm">
            As soon as possible
            {chosen === undefined
              ? ""
              : ` · about ${chosen.etaMinutes} minutes`}
            . Scheduling for later is not part of this project.
          </p>
        </Section>

        <Section title="3. Contact">
          <p className="rounded-2xl bg-sand px-4 py-3 text-sm">
            {user.name} ·{" "}
            {user.phone ?? "no phone yet, the courier will call the door"}
          </p>
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold">
              Note for the kitchen or the courier
              <span className="ml-1.5 font-normal text-muted">optional</span>
            </span>
            <textarea
              name="comment"
              rows={2}
              maxLength={300}
              placeholder="Call when you are at the main entrance"
              className="rounded-2xl border border-edge bg-white px-4 py-3 text-base"
            />
          </label>
        </Section>

        {points > 0 && (
          <Section title="4. Points">
            <label className="flex items-start gap-3 rounded-2xl bg-sand px-4 py-3.5">
              <input
                type="checkbox"
                checked={spendPoints}
                onChange={(event) => setSpendPoints(event.target.checked)}
                className="mt-1 size-4.5 accent-[#e4572e]"
              />
              <span className="flex flex-col gap-0.5 text-sm">
                <strong className="font-semibold">
                  Pay with my {points} points
                </strong>
                <span className="text-muted">
                  {pointsUsed > 0
                    ? `${pointsUsed} points come off this order.`
                    : "Points cover up to 30% of an order."}
                </span>
              </span>
            </label>
          </Section>
        )}

        <Section title={points > 0 ? "5. Payment" : "4. Payment"}>
          <ChoiceCards
            name="payment"
            legend="How do you want to pay"
            value={paymentMethod}
            onChange={setPaymentMethod}
            choices={[
              {
                value: "CARD_ONLINE",
                label: "Card online",
                note: "You pay on the page of the bank",
              },
              {
                value: "CASH",
                label: cashLabel(deliveryType),
                note:
                  deliveryType === "PICKUP"
                    ? "Pay when you collect the order"
                    : "Pay the courier when the order arrives",
              },
            ]}
          />
        </Section>
      </div>

      <section className="flex flex-col gap-4 rounded-[24px] bg-white px-5 py-5 shadow-flat sm:px-6 lg:sticky lg:top-24">
        <h2 className="font-display text-xl font-medium tracking-tight">
          {cart.restaurantName}
        </h2>
        <ul className="flex flex-col gap-1.5 text-sm">
          {cart.lines.map((line) => (
            <li key={line.componentId} className="flex justify-between gap-3">
              <span>
                {line.quantity} × {line.name}
              </span>
              <span className="tabular-nums">
                {formatPrice(String(Number(line.price) * line.quantity))}
              </span>
            </li>
          ))}
        </ul>
        <OrderSummary
          rows={[
            { label: "Dishes", value: String(subtotal) },
            {
              label: DELIVERY_LABELS[deliveryType],
              value: chosen?.deliveryFee ?? "0",
            },
            { label: "Service fee", value: chosen?.serviceFee ?? "0" },
            ...(chosen?.adjustments ?? []).map((adjustment) => ({
              label: adjustment.label,
              value: `-${adjustment.amount}`,
            })),
          ]}
          total={chosen?.total ?? String(subtotal)}
        />
        <input type="hidden" name="usePoints" value={pointsUsed} />
        <FormAlert message={state.message ?? message} />
        {quote !== null && quote.belowMinimum && (
          <p className="rounded-2xl bg-sand px-4 py-3 text-sm">
            The minimum order here is {formatPrice(quote.minOrder)}.
          </p>
        )}
        <SubmitButton
          pending={pending}
          pendingLabel="Placing the order…"
          disabled={blocked}
        >
          {`Place the order · ${formatPrice(chosen?.total ?? String(subtotal))}`}
        </SubmitButton>
        <p className="text-[13px] text-muted">
          After you place the order you can follow every step on the next
          screen.
        </p>
      </section>
    </form>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-[24px] bg-white px-5 py-5 shadow-flat sm:px-6">
      <h2 className="font-display text-lg font-medium tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}
