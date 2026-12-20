"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { cartCount, cartSubtotal } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

interface CartBarProps {
  restaurantId: string;
  minOrder: string;
}

export function CartBar({ restaurantId, minOrder }: CartBarProps) {
  const { cart } = useCart();
  if (cart === null || cart.restaurantId !== restaurantId) {
    return null;
  }

  const count = cartCount(cart);
  const subtotal = cartSubtotal(cart);
  const missing = Number(minOrder) - subtotal;

  return (
    <div className="sticky bottom-4 z-10 flex justify-center">
      <div className="flex w-full max-w-xl flex-wrap items-center gap-x-4 gap-y-2 rounded-[22px] bg-ink px-5 py-3.5 text-white shadow-card">
        <p className="flex min-w-0 flex-1 flex-col leading-tight">
          <strong className="font-semibold">
            {count === 1 ? "1 dish" : `${count} dishes`} ·{" "}
            {formatPrice(String(subtotal))}
          </strong>
          {missing > 0 && (
            <span className="text-[13px] text-[#c9d0df]">
              {formatPrice(String(missing))} to the minimum order
            </span>
          )}
        </p>
        <Link
          href="/cart"
          className="flex min-h-11 items-center rounded-2xl bg-accent px-5 font-semibold text-white hover:brightness-110"
        >
          Go to cart
        </Link>
      </div>
    </div>
  );
}
