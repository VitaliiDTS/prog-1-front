import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";
import { addressLine, currentAddress } from "@/lib/address";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const user = await requireUser("/checkout");
  const address = await currentAddress();

  return (
    <main className="page-container flex flex-1 flex-col gap-6 pt-7 pb-18">
      <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.035em]">
        Checkout
      </h1>
      <CheckoutForm user={user} address={addressLine(address)} />
    </main>
  );
}
