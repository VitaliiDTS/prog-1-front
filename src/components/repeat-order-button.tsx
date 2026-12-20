"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useCart } from "@/components/cart-provider";
import { repeatOrder } from "@/lib/repeat-actions";

interface RepeatOrderButtonProps {
  orderId: string;
}

export function RepeatOrderButton({ orderId }: RepeatOrderButtonProps) {
  const { replaceCart } = useCart();
  const [message, setMessage] = useState<string | undefined>(undefined);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const repeat = () => {
    setMessage(undefined);
    startTransition(async () => {
      const { cart, message: said } = await repeatOrder(orderId);
      if (cart === null) {
        setMessage(said);
        return;
      }
      replaceCart(cart);
      router.push("/cart");
    });
  };

  return (
    <div className="flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={repeat}
        disabled={pending}
        className="min-h-11 rounded-2xl border border-edge px-4 text-[15px] font-semibold hover:bg-sand disabled:opacity-60"
      >
        {pending ? "Filling the cart…" : "Repeat order"}
      </button>
      {message !== undefined && (
        <p role="alert" className="text-sm font-medium text-accent-strong">
          {message}
        </p>
      )}
    </div>
  );
}
