"use client";

import { useState, useTransition } from "react";
import { FormAlert } from "@/components/form-alert";
import { formatPrice } from "@/lib/format";
import { decideTestPayment } from "@/lib/payment-actions";

interface TestBankCardProps {
  paymentRef: string;
  purpose: string;
  amount: string;
}

export function TestBankCard({
  paymentRef,
  purpose,
  amount,
}: TestBankCardProps) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string>();

  const decide = (approved: boolean) => {
    setMessage(undefined);
    startTransition(async () => {
      const result = await decideTestPayment(paymentRef, approved);
      setMessage(result.message);
      if (result.returnUrl !== undefined) {
        window.location.assign(result.returnUrl);
      }
    });
  };

  return (
    <div className="flex w-full max-w-lg flex-col gap-5 rounded-[28px] bg-white px-6 py-7 shadow-card sm:px-8">
      <div className="flex items-center justify-between gap-3">
        <strong className="font-display text-lg font-bold tracking-tight">
          Leleka Test Bank
        </strong>
        <span className="rounded-full bg-sand px-2.5 py-1 text-[13px] font-semibold">
          Demo payment
        </span>
      </div>
      <p className="text-muted text-pretty">
        This page stands in for a real bank. Nothing is charged and no card
        number is ever asked for or stored.
      </p>
      <dl className="flex flex-col gap-2 rounded-2xl bg-linen px-4 py-3.5 text-[15px]">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Payment</dt>
          <dd className="text-right">{purpose}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-line pt-2.5 text-[17px] font-bold">
          <dt>Amount</dt>
          <dd className="tabular-nums">{formatPrice(amount)}</dd>
        </div>
      </dl>
      <FormAlert message={message} />
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={pending}
          onClick={() => decide(true)}
          className="min-h-12 flex-1 rounded-2xl bg-accent px-5 font-semibold text-white hover:brightness-110 disabled:opacity-60"
        >
          {pending ? "Talking to the bank…" : "Approve the payment"}
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() => decide(false)}
          className="min-h-12 flex-1 rounded-2xl border border-edge px-5 font-semibold hover:bg-sand disabled:opacity-60"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
