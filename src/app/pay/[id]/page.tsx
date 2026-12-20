import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { TestBankCard } from "@/components/test-bank-card";
import { isUuid } from "@/lib/ids";
import { getOrder } from "@/lib/orders";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Leleka Test Bank" };

export default async function PayPage({ params }: PageProps<"/pay/[id]">) {
  const { id } = await params;
  if (!isUuid(id)) {
    notFound();
  }
  await requireUser(`/pay/${id}`);
  const order = await getOrder(id);
  if (order === null) {
    notFound();
  }
  if (!order.needsPayment) {
    redirect(`/orders/${id}`);
  }

  return (
    <main className="page-container flex flex-1 items-center justify-center py-10">
      <TestBankCard
        orderId={order.id}
        restaurantName={order.restaurantName}
        total={order.total}
      />
    </main>
  );
}
