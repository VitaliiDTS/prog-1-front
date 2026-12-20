"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { BankCard } from "@/components/bank-card";
import { confirmPayment } from "@/lib/order-actions";

interface TestBankCardProps {
  orderId: string;
  restaurantName: string;
  total: string;
}

export function TestBankCard({
  orderId,
  restaurantName,
  total,
}: TestBankCardProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string>();

  const decide = (approved: boolean) => {
    setMessage(undefined);
    startTransition(async () => {
      const result = await confirmPayment(orderId, approved);
      if (result.order === null) {
        setMessage(result.message);
        return;
      }
      router.replace(`/orders/${orderId}`);
    });
  };

  return (
    <BankCard
      merchant={`Leleka · ${restaurantName}`}
      referenceLabel="Order"
      reference={orderId.slice(0, 8)}
      total={total}
      pending={pending}
      message={message}
      onDecide={decide}
    />
  );
}
