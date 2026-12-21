"use client";

import type { ReactNode } from "react";

interface SubmitButtonProps {
  pending: boolean;
  pendingLabel: string;
  disabled?: boolean;
  children: ReactNode;
}

export function SubmitButton({
  pending,
  pendingLabel,
  disabled = false,
  children,
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="min-h-12 rounded-2xl bg-accent px-5.5 font-semibold text-white hover:brightness-110 disabled:opacity-60"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
