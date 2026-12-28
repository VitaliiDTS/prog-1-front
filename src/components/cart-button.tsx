"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import { cartCount } from "@/lib/cart";

const HIDDEN_ON = ["/cart", "/checkout", "/sign-in", "/sign-up", "/test-bank"];

export function CartButton() {
  const pathname = usePathname();
  const { cart } = useCart();
  const count = cartCount(cart);

  if (count === 0 || HIDDEN_ON.some((page) => pathname.startsWith(page))) {
    return null;
  }

  return (
    <Link
      href="/cart"
      className="flex min-h-12 items-center gap-2 rounded-2xl border border-edge bg-white px-4 text-[15px] font-semibold hover:bg-sand"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="shrink-0 text-accent"
      >
        <path d="M5 7h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9z" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </svg>
      Cart
      <span className="flex size-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
        {count}
        <span className="sr-only"> dishes</span>
      </span>
    </Link>
  );
}
