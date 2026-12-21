"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { FormAlert } from "@/components/form-alert";
import { moveOrder } from "@/lib/admin-actions";
import { formatDateTime, formatPrice } from "@/lib/format";
import { STATUS_LABELS } from "@/lib/order-status";
import type { Order, OrderStatus } from "@/lib/types";

function nextSteps(order: Order): OrderStatus[] {
  switch (order.status) {
    case "PLACED":
      return ["ACCEPTED", "REJECTED"];
    case "ACCEPTED":
      return ["PREPARING"];
    case "PREPARING":
      return ["READY"];
    case "READY":
      return order.deliveryType === "PICKUP" ? ["DELIVERED"] : ["DELIVERING"];
    case "DELIVERING":
      return ["DELIVERED"];
    default:
      return [];
  }
}

const STEP_LABELS: Partial<Record<OrderStatus, string>> = {
  ACCEPTED: "Accept",
  REJECTED: "Reject",
  PREPARING: "Start cooking",
  READY: "Ready",
  DELIVERING: "Give to a courier",
  DELIVERED: "Collected",
};

function dishCount(order: Order): string {
  const dishes = order.lines.reduce((sum, line) => sum + line.quantity, 0);
  return dishes === 1 ? "1 dish" : `${dishes} dishes`;
}

export function AdminOrderRow({ order }: { order: Order }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string>();
  const steps = nextSteps(order);

  const move = (status: OrderStatus) => {
    setMessage(undefined);
    startTransition(async () => {
      const result = await moveOrder(order.id, status);
      if (!result.ok) {
        setMessage(result.message);
      }
    });
  };

  return (
    <article className="flex flex-col gap-3 rounded-[20px] bg-white px-5 py-4 shadow-flat">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <Link
          href={`/orders/${order.id}`}
          className="font-semibold hover:text-accent-strong"
        >
          {order.id.slice(0, 8)}
        </Link>
        <span>{order.restaurantName}</span>
        <span className="text-sm text-muted">
          {formatDateTime(order.createdAt)} · {dishCount(order)} ·{" "}
          {order.address === null ? "Pickup" : order.address}
        </span>
        <strong className="ml-auto tabular-nums">
          {formatPrice(order.total)}
        </strong>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-sand px-2.5 py-1 text-[13px] font-semibold">
          {STATUS_LABELS[order.status]}
        </span>
        {steps.map((step) => (
          <button
            key={step}
            type="button"
            disabled={pending}
            onClick={() => move(step)}
            className="min-h-9 rounded-full border border-edge px-3.5 text-sm font-semibold hover:bg-sand disabled:opacity-60"
          >
            {step === "DELIVERED" && order.deliveryType !== "PICKUP"
              ? "Delivered"
              : STEP_LABELS[step]}
          </button>
        ))}
      </div>
      <FormAlert message={message} />
    </article>
  );
}
