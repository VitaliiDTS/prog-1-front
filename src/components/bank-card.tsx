"use client";

import type { ReactNode } from "react";
import { FormAlert } from "@/components/form-alert";
import { formatPrice } from "@/lib/format";

interface BankCardProps {
  merchant: string;
  reference: string;
  referenceLabel: string;
  total: string;
  pending: boolean;
  message?: string;
  onDecide: (approved: boolean) => void;
  children?: ReactNode;
}

export function BankCard({
  merchant,
  reference,
  referenceLabel,
  total,
  pending,
  message,
  onDecide,
  children,
}: BankCardProps) {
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
      {children}
      <dl className="flex flex-col gap-2 rounded-2xl bg-linen px-4 py-3.5 text-[15px]">
        <Row label="Merchant" value={merchant} />
        <Row label={referenceLabel} value={reference} />
        <div className="flex justify-between gap-4 border-t border-line pt-2.5 text-[17px] font-bold">
          <dt>Amount</dt>
          <dd className="tabular-nums">{formatPrice(total)}</dd>
        </div>
      </dl>
      <FormAlert message={message} />
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={pending}
          onClick={() => onDecide(true)}
          className="min-h-12 flex-1 rounded-2xl bg-accent px-5 font-semibold text-white hover:brightness-110 disabled:opacity-60"
        >
          {pending ? "Talking to the bank…" : "Approve the payment"}
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() => onDecide(false)}
          className="min-h-12 flex-1 rounded-2xl border border-edge px-5 font-semibold hover:bg-sand disabled:opacity-60"
        >
          Decline
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="truncate">{value}</dd>
    </div>
  );
}
