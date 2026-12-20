import { statusSteps, stepLabel } from "@/lib/order-status";
import type { Order } from "@/lib/types";

interface OrderTimelineProps {
  order: Order;
}

export function OrderTimeline({ order }: OrderTimelineProps) {
  const steps = statusSteps(order.deliveryType);
  const reached = new Set(order.history.map((entry) => entry.status));
  const current = steps.indexOf(order.status);

  return (
    <ol className="flex flex-col gap-3">
      {steps.map((step, index) => {
        const done =
          reached.has(step) && (index < current || step === "DELIVERED");
        const now = step === order.status;
        return (
          <li key={step} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`flex size-6 flex-none items-center justify-center rounded-full text-xs font-bold ${
                done
                  ? "bg-mint text-success-strong"
                  : now
                    ? "bg-accent text-white"
                    : "bg-sand text-muted"
              }`}
            >
              {done ? "✓" : index + 1}
            </span>
            <span className={now ? "font-semibold" : done ? "" : "text-muted"}>
              {stepLabel(step, order.deliveryType)}
              {now && <span className="sr-only"> — current step</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
