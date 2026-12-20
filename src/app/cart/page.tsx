import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = { title: "Your cart" };

export default function CartPage() {
  return (
    <main className="page-container flex flex-1 flex-col gap-6 pt-7 pb-18">
      <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
        Your cart
      </h1>
      <CartView />
    </main>
  );
}
