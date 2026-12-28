"use client";

import { useActionState, type ReactNode } from "react";
import { FormAlert } from "@/components/form-alert";
import type { PayState } from "@/lib/payment-actions";

type Look = "wide" | "accent" | "quiet";

interface PayButtonProps {
  action: () => Promise<PayState>;
  look: Look;
  children: ReactNode;
}

const NOTHING_YET: PayState = {};

const LOOKS: Record<Look, string> = {
  wide: "bg-accent text-white hover:brightness-110",
  accent: "self-start bg-accent text-white hover:brightness-110",
  quiet: "self-start border border-edge hover:bg-sand",
};

export function PayButton({ action, look, children }: PayButtonProps) {
  const [state, pay, pending] = useActionState(action, NOTHING_YET);

  return (
    <form action={pay} className="mt-auto flex flex-col gap-2">
      <FormAlert message={state.message} />
      <button
        type="submit"
        disabled={pending}
        className={`min-h-12 rounded-2xl px-5 font-semibold disabled:opacity-60 ${LOOKS[look]}`}
      >
        {pending ? "Opening the bank…" : children}
      </button>
    </form>
  );
}
