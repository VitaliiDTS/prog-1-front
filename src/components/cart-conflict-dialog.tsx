"use client";

import { useCart } from "@/components/cart-provider";
import { Modal } from "@/components/modal";

export function CartConflictDialog() {
  const { cart, pending, replaceWith, dismissPending } = useCart();

  return (
    <Modal
      open={pending !== null}
      title="Start a new cart?"
      onClose={dismissPending}
    >
      {pending !== null && (
        <div className="flex flex-col gap-4 px-6 py-6">
          <h2 className="font-display text-xl font-medium tracking-tight">
            Start a new cart?
          </h2>
          <p className="text-muted text-pretty">
            Your cart holds dishes from {cart?.restaurantName}. One order can
            come from one restaurant, so adding {pending.line.name} empties the
            old cart.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => replaceWith(pending)}
              className="min-h-12 flex-1 rounded-2xl bg-accent px-5 font-semibold text-white hover:brightness-110"
            >
              Start a new cart
            </button>
            <button
              type="button"
              onClick={dismissPending}
              className="min-h-12 flex-1 rounded-2xl border border-edge px-5 font-semibold hover:bg-sand"
            >
              Keep the old one
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
