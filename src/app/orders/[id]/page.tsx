import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CancelOrderButton } from "@/components/cancel-order-button";
import { DeliveryMap } from "@/components/delivery-map";
import { OrderStatusWatcher } from "@/components/order-status-watcher";
import { OrderStork } from "@/components/order-stork";
import { OrderSummary } from "@/components/order-summary";
import { OrderTimeline } from "@/components/order-timeline";
import { PayButton } from "@/components/pay-button";
import { ReviewForm } from "@/components/review-form";
import { Stars } from "@/components/stars";
import { StorkMessage } from "@/components/stork-message";
import { cashLabel, DELIVERY_LABELS } from "@/lib/cart";
import { getDeliveryPlan } from "@/lib/delivery";
import { formatPrice } from "@/lib/format";
import { isUuid } from "@/lib/ids";
import { isClosed, STATUS_LABELS } from "@/lib/order-status";
import { getOrder } from "@/lib/orders";
import { payForOrder } from "@/lib/payment-actions";
import { getOrderReview } from "@/lib/reviews";
import { requireUser } from "@/lib/session";
import type { Order } from "@/lib/types";

export const metadata: Metadata = { title: "Your order" };

export default async function OrderPage({ params }: PageProps<"/orders/[id]">) {
  const { id } = await params;
  if (!isUuid(id)) {
    notFound();
  }
  await requireUser(`/orders/${id}`);
  const order = await getOrder(id);
  if (order === null) {
    notFound();
  }
  const closed = order.status === "CANCELLED" || order.status === "REJECTED";
  const plan =
    closed || order.needsPayment || order.address === null
      ? null
      : await getDeliveryPlan(order.id);
  const delivered = order.status === "DELIVERED";
  const review = delivered ? await getOrderReview(order.id) : null;

  return (
    <main className="page-container flex flex-1 flex-col gap-6 pt-7 pb-18">
      <OrderStatusWatcher orderId={order.id} status={order.status} />

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:text-accent-strong">
          Restaurants
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="font-semibold text-ink">
          Order {order.id.slice(0, 8)}
        </span>
      </nav>

      {closed ? (
        <StorkMessage pose="sleep" title={STATUS_LABELS[order.status]}>
          <p>{order.closeReason ?? "The order is closed."}</p>
          <p>{refundNote(order)}</p>
        </StorkMessage>
      ) : (
        <Arrival order={order} />
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_21rem] lg:items-start">
        {order.needsPayment && (
          <section className="flex flex-col gap-4 rounded-[24px] bg-white px-5 py-5 shadow-flat sm:px-6">
            <h2 className="font-display text-xl font-medium tracking-tight">
              Payment
            </h2>
            <p className="text-muted text-pretty">
              The bank has not confirmed the payment yet. If the card was
              declined, try again or take another one. An unpaid order is
              cancelled after 15 minutes.
            </p>
            <PayButton action={payForOrder.bind(null, order.id)} look="wide">
              Pay {formatPrice(order.total)}
            </PayButton>
            {order.canCancel && <CancelOrderButton orderId={order.id} />}
          </section>
        )}

        {!closed && !order.needsPayment && (
          <section className="flex flex-col gap-4 rounded-[24px] bg-white px-5 py-5 shadow-flat sm:px-6">
            <h2 className="font-display text-xl font-medium tracking-tight">
              Where it is
            </h2>
            {plan !== null && (
              <DeliveryMap plan={plan} live={order.status === "DELIVERING"} />
            )}
            <OrderTimeline order={order} />
            {order.canCancel && <CancelOrderButton orderId={order.id} />}
          </section>
        )}

        {delivered &&
          (review === null ? (
            <ReviewForm
              orderId={order.id}
              restaurantName={order.restaurantName}
            />
          ) : (
            <section className="flex flex-col gap-3 rounded-[20px] bg-white px-5 py-5 shadow-flat sm:px-6">
              <h2 className="font-display text-xl font-medium tracking-tight">
                Your review
              </h2>
              <Stars rating={review.rating} size={22} />
              {review.text !== "" && (
                <p className="text-pretty">{review.text}</p>
              )}
              <Link
                href={`/restaurants/${order.restaurantId}#reviews`}
                className="text-sm font-semibold hover:text-accent-strong"
              >
                See every review of {order.restaurantName}
              </Link>
            </section>
          ))}

        <section className="flex flex-col gap-4 rounded-[24px] bg-white px-5 py-5 shadow-flat sm:px-6">
          <h2 className="font-display text-xl font-medium tracking-tight">
            <Link
              href={`/restaurants/${order.restaurantId}`}
              className="text-accent-strong"
            >
              {order.restaurantName}
            </Link>
          </h2>
          <ul className="flex flex-col gap-1.5 text-sm">
            {order.lines.map((line) => (
              <li
                key={`${line.name}-${line.unitPrice}`}
                className="flex flex-col"
              >
                <span className="flex justify-between gap-3">
                  <span>
                    {line.quantity} × {line.name}
                  </span>
                  <span className="tabular-nums">
                    {formatPrice(line.total)}
                  </span>
                </span>
                {line.note !== "" && (
                  <span className="text-muted">“{line.note}”</span>
                )}
              </li>
            ))}
          </ul>
          <OrderSummary
            rows={[
              { label: "Dishes", value: order.foodSubtotal },
              {
                label: DELIVERY_LABELS[order.deliveryType],
                value: order.deliveryFee,
              },
              { label: "Service fee", value: order.serviceFee },
              ...order.adjustments.map((adjustment) => ({
                label: adjustment.label,
                value: `-${adjustment.amount}`,
              })),
            ]}
            total={order.total}
          />
          <dl className="flex flex-col gap-1.5 border-t border-line pt-3 text-sm">
            <Fact
              label="Payment"
              value={
                order.paymentMethod === "CASH"
                  ? cashLabel(order.deliveryType)
                  : "Card online"
              }
            />
            {order.address !== null && (
              <Fact label="Address" value={order.address} />
            )}
            {order.comment !== "" && (
              <Fact label="Note" value={order.comment} />
            )}
          </dl>
        </section>
      </div>
    </main>
  );
}

function refundNote(order: Order): string {
  if (order.paymentMethod === "CASH") {
    return "Nothing was charged for it.";
  }
  return order.history.some((entry) => entry.status === "PLACED")
    ? "The payment went back to your card."
    : "The card was never charged.";
}

function arrivalTitle(order: Order): string {
  const pickup = order.deliveryType === "PICKUP";
  if (order.needsPayment) {
    return "Pay to send it to the kitchen";
  }
  if (isClosed(order.status)) {
    return pickup ? "Picked up. Enjoy it!" : "Delivered. Enjoy it!";
  }
  if (pickup && order.status === "READY") {
    return "Ready to collect";
  }
  return pickup
    ? `Ready in about ${order.etaMinutes} minutes`
    : `Arriving in about ${order.etaMinutes} minutes`;
}

function whereLine(order: Order): string {
  if (order.needsPayment) {
    return `${order.restaurantName} starts cooking right after that.`;
  }
  if (order.deliveryType === "PICKUP") {
    return isClosed(order.status)
      ? `You collected it at ${order.restaurantName}.`
      : `Collect it at ${order.restaurantName}.`;
  }
  const address = order.address ?? "your address";
  return isClosed(order.status)
    ? `The courier brought it to ${address}.`
    : `The courier brings it to ${address}.`;
}

function Arrival({ order }: { order: Order }) {
  return (
    <section className="flex flex-wrap items-center gap-x-8 gap-y-5 rounded-[28px] bg-ink px-6 py-7 text-white sm:px-9">
      <div className="flex min-w-0 grow basis-64 flex-col gap-2">
        <p className="text-[15px] text-[#c9d0df]">
          {STATUS_LABELS[order.status]}
        </p>
        <h1 className="font-display text-[clamp(1.5rem,4vw,2rem)] leading-tight font-bold tracking-[-0.035em] text-balance">
          {arrivalTitle(order)}
        </h1>
        <p className="text-[15px] text-[#c9d0df]">{whereLine(order)}</p>
      </div>
      <OrderStork status={order.status} />
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="min-w-0 text-right">{value}</dd>
    </div>
  );
}
