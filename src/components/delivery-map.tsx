"use client";

import dynamic from "next/dynamic";
import type { DeliveryPlan } from "@/lib/types";

const DeliveryMapCanvas = dynamic(
  () => import("@/components/delivery-map-canvas"),
  {
    ssr: false,
    loading: () => (
      <div className="h-72 w-full animate-pulse rounded-[20px] border border-line bg-sand sm:h-80" />
    ),
  },
);

interface DeliveryMapProps {
  plan: DeliveryPlan;
  live: boolean;
}

export function DeliveryMap({ plan, live }: DeliveryMapProps) {
  if (plan.destination === null || plan.route.length < 2) {
    return null;
  }

  return <DeliveryMapCanvas plan={plan} live={live} />;
}
