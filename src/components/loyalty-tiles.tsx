import Link from "next/link";
import type { ReactNode } from "react";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { Loyalty } from "@/lib/types";

export function LoyaltyTiles({ loyalty }: { loyalty: Loyalty }) {
  return (
    <section aria-label="Points and Leleka Plus">
      <ul className="grid gap-4 md:grid-cols-3">
        <li>
          <Tile
            look="dark"
            title="Points"
            value={`${loyalty.points}`}
            action="See points history"
            href="/account/loyalty#history"
          >
            {loyalty.points === 0
              ? "You earn them with every delivered order."
              : `Worth ${formatPrice(loyalty.pointsValue)} at checkout.`}
          </Tile>
        </li>
        <li>
          <RegularTile loyalty={loyalty} />
        </li>
        <li>
          <PlusTile loyalty={loyalty} />
        </li>
      </ul>
    </section>
  );
}

function RegularTile({ loyalty }: { loyalty: Loyalty }) {
  if (loyalty.regular) {
    return (
      <Tile
        title="Regular customer"
        value={`−${loyalty.regularDiscountPercent}% on dishes`}
        action="See your discount"
        href="/account/loyalty#regular"
      >
        Taken off every order automatically.
      </Tile>
    );
  }

  const goal = loyalty.deliveredOrders + loyalty.ordersUntilRegular;

  return (
    <Tile
      title="Regular customer"
      value={`${loyalty.deliveredOrders} of ${goal} orders`}
      action="See how it works"
      href="/account/loyalty#regular"
    >
      {loyalty.ordersUntilRegular} more delivered{" "}
      {loyalty.ordersUntilRegular === 1 ? "order" : "orders"} and you take{" "}
      {loyalty.regularDiscountPercent}% off the dishes.
    </Tile>
  );
}

function PlusTile({ loyalty }: { loyalty: Loyalty }) {
  return loyalty.plus ? (
    <Tile
      title="Leleka Plus"
      value="Free delivery"
      action="Add more days"
      href="/account/loyalty#plus"
    >
      Standard delivery is free until {formatDateTime(loyalty.plusUntil ?? "")}.
    </Tile>
  ) : (
    <Tile
      title="Leleka Plus"
      value="Not active"
      action="Get Leleka Plus"
      href="/account/loyalty#plus"
    >
      {formatPrice(loyalty.plusPrice)} for {loyalty.plusDays} days of free
      standard delivery.
    </Tile>
  );
}

const LOOKS = {
  dark: {
    card: "bg-ink text-white hover:brightness-110",
    muted: "text-[#c9d0df]",
    action: "text-white",
  },
  light: {
    card: "bg-white shadow-flat hover:bg-sand",
    muted: "text-muted",
    action: "text-accent-strong",
  },
};

interface TileProps {
  title: string;
  value: string;
  action: string;
  href: string;
  look?: keyof typeof LOOKS;
  children: ReactNode;
}

function Tile({
  title,
  value,
  action,
  href,
  look = "light",
  children,
}: TileProps) {
  const { card, muted, action: actionColor } = LOOKS[look];

  return (
    <Link
      href={href}
      className={`flex h-full flex-col gap-1 rounded-[20px] px-5 py-5 sm:px-6 ${card}`}
    >
      <span className="text-[17px] font-semibold tracking-tight">{title}</span>
      <strong className="font-display text-2xl font-bold tracking-tight">
        {value}
      </strong>
      <span className={`text-[15px] ${muted}`}>{children}</span>
      <span
        className={`mt-auto flex items-center gap-1.5 pt-3 text-[15px] font-semibold ${actionColor}`}
      >
        {action}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
