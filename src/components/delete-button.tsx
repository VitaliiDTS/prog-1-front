"use client";

import { useState } from "react";

interface DeleteButtonProps {
  what: string;
  pending: boolean;
  onDelete: () => void;
}

export function DeleteButton({ what, pending, onDelete }: DeleteButtonProps) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button
        type="button"
        disabled={pending}
        onClick={() => setAsking(true)}
        className="min-h-12 rounded-2xl px-4 font-semibold text-accent-strong hover:bg-blush disabled:opacity-60"
      >
        Delete
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Delete ${what}`}
      className="flex flex-wrap items-center gap-2"
    >
      <span className="text-sm font-semibold">Delete {what} for good?</span>
      <button
        type="button"
        autoFocus
        disabled={pending}
        onClick={() => setAsking(false)}
        className="min-h-11 rounded-2xl border border-edge px-4 text-sm font-semibold hover:bg-sand disabled:opacity-60"
      >
        Keep it
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={onDelete}
        className="min-h-11 rounded-2xl bg-ink px-4 text-sm font-semibold text-white disabled:opacity-60"
      >
        Yes, delete
      </button>
    </div>
  );
}
