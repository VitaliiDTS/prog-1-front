"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { FormAlert } from "@/components/form-alert";
import { cancelOrder } from "@/lib/order-actions";

interface CancelOrderButtonProps {
  orderId: string;
}

export function CancelOrderButton({ orderId }: CancelOrderButtonProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string>();

  return (
    <div className="flex flex-col gap-2">
      <FormAlert message={message} />
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          setMessage(undefined);
          startTransition(async () => {
            const result = await cancelOrder(orderId);
            setMessage(result.message);
            router.refresh();
          });
        }}
        className="min-h-12 rounded-2xl border border-edge px-5 font-semibold hover:bg-sand disabled:opacity-60"
      >
        {pending ? "Cancelling…" : "Cancel the order"}
      </button>
    </div>
  );
}
