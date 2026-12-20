import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDateTime, formatPrice } from "@/lib/format";
import { getLoyalty } from "@/lib/loyalty";
import { requireUser } from "@/lib/session";
import type { Loyalty } from "@/lib/types";

export const metadata: Metadata = { title: "Points and Leleka Plus" };

export default async function LoyaltyPage() {
  await requireUser("/account/loyalty");
  const loyalty = await getLoyalty();
  if (loyalty === null) {
    notFound();
  }

  return (
    <main className="page-container flex flex-1 flex-col gap-7 pt-7 pb-18">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/account" className="hover:text-accent-strong">
              Your account
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-ink">
            Points and Leleka Plus
          </li>
        </ol>
      </nav>

      <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
        Points and Leleka Plus
      </h1>

      <div className="flex flex-wrap gap-5">
        <section className="flex min-w-0 flex-[1_1_18rem] flex-col gap-2 rounded-[20px] bg-ink px-6 py-6 text-white">
          <span className="text-sm text-[#c9d0df]">Your points</span>
          <strong className="font-display text-[2.5rem] leading-none font-bold">
            {loyalty.points}
          </strong>
          <p className="text-[15px] text-[#c9d0df]">
            Worth {formatPrice(loyalty.pointsValue)} at checkout. Points can pay
            for up to {loyalty.maxShareOfOrderPercent}% of an order.
          </p>
        </section>

        <section className="flex min-w-0 flex-[1_1_18rem] flex-col gap-2 rounded-[20px] bg-white px-6 py-6 shadow-flat">
          <h2 className="font-display text-xl font-medium tracking-tight">
            Regular customer
          </h2>
          <p className="text-[15px] text-muted">
            {loyalty.regular
              ? `You take ${loyalty.regularDiscountPercent}% off the dishes on every order.`
              : `${loyalty.ordersUntilRegular} more delivered ${
                  loyalty.ordersUntilRegular === 1 ? "order" : "orders"
                } and you take ${loyalty.regularDiscountPercent}% off the dishes.`}
          </p>
          <p className="mt-auto pt-2 text-sm text-muted">
            {loyalty.deliveredOrders === 1
              ? "1 order delivered so far."
              : `${loyalty.deliveredOrders} orders delivered so far.`}
          </p>
        </section>

        <section className="flex min-w-0 flex-[1_1_18rem] flex-col gap-2 rounded-[20px] bg-white px-6 py-6 shadow-flat">
          <h2 className="font-display text-xl font-medium tracking-tight">
            Leleka Plus
          </h2>
          {loyalty.plus ? (
            <>
              <p className="text-[15px] text-muted">
                Standard delivery is free until{" "}
                {formatDateTime(loyalty.plusUntil ?? "")}.
              </p>
              <Link
                href="/pay/plus"
                className="mt-auto flex min-h-12 items-center self-start rounded-2xl border border-edge px-5 font-semibold hover:bg-sand"
              >
                Add another {loyalty.plusDays} days
              </Link>
            </>
          ) : (
            <>
              <p className="text-[15px] text-muted">
                {formatPrice(loyalty.plusPrice)} for {loyalty.plusDays} days of
                free standard delivery. Express orders still pay their
                surcharge.
              </p>
              <Link
                href="/pay/plus"
                className="mt-auto flex min-h-12 items-center self-start rounded-2xl bg-accent px-5 font-semibold text-white hover:brightness-110"
              >
                Get Leleka Plus
              </Link>
            </>
          )}
        </section>
      </div>

      <section className="flex flex-col gap-3.5">
        <h2 className="font-display text-xl font-medium tracking-tight">
          Points history
        </h2>
        {loyalty.history.length === 0 ? (
          <p className="rounded-[20px] bg-white px-5 py-6 text-muted shadow-flat">
            Points show up here once an order is delivered.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {loyalty.history.map((entry) => (
              <li key={entry.id}>
                <Entry entry={entry} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

function Entry({ entry }: { entry: Loyalty["history"][number] }) {
  return (
    <article className="flex flex-wrap items-center gap-x-5 gap-y-1.5 rounded-[20px] bg-white px-5 py-3.5 shadow-flat">
      <div className="flex min-w-0 flex-[1_1_16rem] flex-col">
        <span className="font-semibold">{entry.reason}</span>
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
        className={`ml-auto tabular-nums ${
          entry.points > 0 ? "text-success" : "text-accent-strong"
        }`}
      >
        {entry.points > 0 ? `+${entry.points}` : entry.points}
      </strong>
    </article>
  );
}
