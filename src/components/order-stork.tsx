import Image from "next/image";
import { STORKS } from "@/lib/storks";
import type { OrderStatus } from "@/lib/types";

const POSES: Partial<Record<OrderStatus, keyof typeof STORKS>> = {
  PREPARING: "cook",
  READY: "joy",
  DELIVERING: "fly",
  DELIVERED: "joy",
};

export function OrderStork({ status }: { status: OrderStatus }) {
  const stork = STORKS[POSES[status] ?? "stand"];

  return (
    <Image
      src={stork.src}
      alt=""
      width={stork.width}
      height={stork.height}
      priority
      className="mx-auto h-36 w-auto sm:mx-0"
    />
  );
}
