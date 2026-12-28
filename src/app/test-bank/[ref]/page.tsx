import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { TestBankCard } from "@/components/test-bank-card";
import { getTestBankPayment } from "@/lib/test-bank";

export const metadata: Metadata = { title: "Leleka Test Bank" };

export default async function TestBankPage({
  params,
}: PageProps<"/test-bank/[ref]">) {
  const { ref } = await params;
  const payment = await getTestBankPayment(ref);
  if (payment === null) {
    notFound();
  }
  if (!payment.open) {
    redirect(payment.returnUrl);
  }

  return (
    <main className="page-container flex flex-1 items-center justify-center py-10">
      <TestBankCard
        paymentRef={ref}
        purpose={payment.purpose}
        amount={payment.amount}
      />
    </main>
  );
}
