"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { BankCard } from "@/components/bank-card";
import { buyPlus } from "@/lib/loyalty-actions";

interface PlusBankCardProps {
  price: string;
  days: number;
}

export function PlusBankCard({ price, days }: PlusBankCardProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string>();

  const decide = (approved: boolean) => {
    setMessage(undefined);
    startTransition(async () => {
      const purchase = await buyPlus(approved);
      if (!purchase.bought) {
        setMessage(purchase.message);
        return;
      }
      router.replace("/account/loyalty");
    });
  };

  return (
    <BankCard
      merchant="Leleka · Leleka Plus"
      referenceLabel="Subscription"
      reference={`${days} days`}
      total={price}
      pending={pending}
      message={message}
      onDecide={decide}
    >
      <p className="rounded-2xl bg-sand px-4 py-3 text-sm">
        Leleka Plus covers standard delivery on every order for {days} days. An
        express order still pays its surcharge.
      </p>
    </BankCard>
  );
}
