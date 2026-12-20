import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlusBankCard } from "@/components/plus-bank-card";
import { getLoyalty } from "@/lib/loyalty";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Leleka Test Bank" };

export default async function PayForPlusPage() {
  await requireUser("/pay/plus");
  const loyalty = await getLoyalty();
  if (loyalty === null) {
    notFound();
  }

  return (
    <main className="page-container flex flex-1 items-center justify-center py-10">
      <PlusBankCard price={loyalty.plusPrice} days={loyalty.plusDays} />
    </main>
  );
}
