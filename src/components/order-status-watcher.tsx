"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { isClosed } from "@/lib/order-status";
import type { OrderStatus, OrderStatusMessage } from "@/lib/types";

interface OrderStatusWatcherProps {
  orderId: string;
  status: OrderStatus;
}

export function OrderStatusWatcher({
  orderId,
  status,
}: OrderStatusWatcherProps) {
  const router = useRouter();

  useEffect(() => {
    if (isClosed(status)) {
      return;
    }
    const source = new EventSource(`/api/orders/${orderId}/stream`);
    source.addEventListener("status", (event) => {
      const message = JSON.parse(event.data) as OrderStatusMessage;
      if (message.status !== status) {
        router.refresh();
      }
    });
    return () => {
      source.close();
    };
  }, [orderId, status, router]);

  return null;
}
