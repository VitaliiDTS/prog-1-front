import Image from "next/image";
import Link from "next/link";
import { PayButton } from "@/components/pay-button";
import { formatDate, formatDateTime, formatPrice } from "@/lib/format";
import { payForPlus } from "@/lib/payment-actions";
import { STORKS } from "@/lib/storks";
import type { Loyalty, LoyaltyEntry } from "@/lib/types";

interface LoyaltyPanelProps {
  loyalty: Loyalty;
  holder: string;
}

export function LoyaltyPanel({ loyalty, holder }: LoyaltyPanelProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="flex flex-col gap-5 rounded-[20px] bg-white px-5 py-5 shadow-flat sm:px-6 sm:py-6">
        <Points loyalty={loyalty} />
        <RegularCustomer loyalty={loyalty} />
      </div>
      <PlusCard loyalty={loyalty} holder={holder} />
      <PointsHistory entries={loyalty.history} />
    </div>
  );
}

function Points({ loyalty }: { loyalty: Loyalty }) {
  return (
    <section className="flex flex-col gap-1.5 border-b border-line pb-5">
      <h2 className="font-semibold">Your points</h2>
      <strong className="font-display text-[2.5rem] leading-none font-bold">
        {loyalty.points}
      </strong>
      <p className="text-[15px] text-muted">
        {loyalty.points === 0
          ? "You earn them with every delivered order."
          : `Worth ${formatPrice(loyalty.pointsValue)}. Spend them at checkout on up to ${loyalty.maxShareOfOrderPercent}% of an order.`}
      </p>
    </section>
  );
}

function RegularCustomer({ loyalty }: { loyalty: Loyalty }) {
  const { deliveredOrders, ordersUntilRegular, regularDiscountPercent } =
    loyalty;
  const goal = deliveredOrders + ordersUntilRegular;

  return (
    <section className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="font-semibold">Regular customer</h2>
        <span className="text-sm font-semibold">
          {loyalty.regular
            ? `−${regularDiscountPercent}% on dishes`
            : `${deliveredOrders} of ${goal} orders`}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="h-2.5 overflow-hidden rounded-full bg-sand"
      >
        <div
          className={`h-full rounded-full ${loyalty.regular ? "bg-success" : "bg-accent"}`}
          style={{ width: `${(deliveredOrders / goal) * 100}%` }}
        />
      </div>
      <p className="text-[15px] text-muted">
        {loyalty.regular
          ? "The discount comes off every order automatically."
          : `${ordersUntilRegular} more delivered ${
              ordersUntilRegular === 1 ? "order" : "orders"
            } and you take ${regularDiscountPercent}% off the dishes.`}
      </p>
    </section>
  );
}

function PlusCard({ loyalty, holder }: LoyaltyPanelProps) {
  const { plusDays, plusUntil } = loyalty;
  const price = formatPrice(loyalty.plusPrice);

  return (
    <section className="flex flex-col gap-5 rounded-[20px] bg-ink px-5 py-5 text-white sm:px-6 sm:py-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Leleka Plus
          </h2>
          <p className="text-[15px] text-[#c9d0df]">
            Free standard delivery on every order. Express still pays its
            surcharge.
          </p>
        </div>
        <Image
          src={STORKS.fly.src}
          alt=""
          width={STORKS.fly.width}
          height={STORKS.fly.height}
          className="h-14 w-auto shrink-0 sm:h-20"
        />
      </div>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        {plusUntil === null ? (
          <p className="font-semibold">Not active yet</p>
        ) : (
          <p className="flex flex-col">
            <strong className="font-semibold">{holder}</strong>
            <span className="text-[15px] text-[#c9d0df]">
              Valid until {formatDate(plusUntil)}
            </span>
          </p>
        )}
        <PayButton
          action={payForPlus}
          look={plusUntil === null ? "accent" : "light"}
        >
          {plusUntil === null
            ? `Get ${plusDays} days for ${price}`
            : `Add ${plusDays} days for ${price}`}
        </PayButton>
      </div>
    </section>
  );
}

function PointsHistory({ entries }: { entries: LoyaltyEntry[] }) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <details className="group rounded-[20px] bg-white shadow-flat md:col-span-2">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-[20px] px-5 font-semibold hover:text-accent-strong sm:px-6 [&::-webkit-details-marker]:hidden">
        Points history
        <Image
          src="/chevron.svg"
          alt=""
          width={16}
          height={16}
          className="group-open:rotate-180"
        />
      </summary>
      <ul className="flex flex-col divide-y divide-line px-5 pb-3 sm:px-6">
        {entries.map((entry) => (
          <li key={entry.id} className="flex items-center gap-5 py-3">
            <div className="flex min-w-0 flex-1 flex-col">
              <span>{entry.reason}</span>
              <span className="text-sm text-muted">
                {formatDateTime(entry.createdAt)}
                {entry.orderId !== null && (
                  <>
                    {" · "}
                    <Link
                      href={`/orders/${entry.orderId}`}
                      className="hover:text-accent-strong"
                    >
                      order {entry.orderId.slice(0, 8)}
                    </Link>
                  </>
                )}
              </span>
            </div>
            <strong
              className={`tabular-nums ${
                entry.points > 0 ? "text-success" : "text-accent-strong"
              }`}
            >
              {entry.points > 0 ? `+${entry.points}` : entry.points}
            </strong>
          </li>
        ))}
      </ul>
    </details>
  );
}
