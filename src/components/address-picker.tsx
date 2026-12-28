"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/modal";
import { PlaceSearch } from "@/components/place-search";
import { chooseAddress, forgetAddress } from "@/lib/address-actions";
import { DEFAULT_ADDRESS } from "@/lib/address-default";
import type { Place } from "@/lib/types";

interface AddressPickerProps {
  address: Place;
  line: string;
}

export function AddressPicker({ address, line }: AddressPickerProps) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const pick = (place: Place | null) => {
    startTransition(async () => {
      await (place === null ? forgetAddress() : chooseAddress(place));
      setOpen(false);
      router.refresh();
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Deliver to ${line}`}
        className="flex min-h-12 items-center gap-2.5 rounded-2xl border border-edge bg-white px-3 text-left hover:bg-sand sm:px-4"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0 text-accent"
        >
          <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
        <span className="hidden max-w-56 flex-col leading-tight sm:flex lg:max-xl:hidden">
          <span className="text-xs text-muted">Deliver to</span>
          <strong className="truncate text-sm font-semibold">{line}</strong>
        </span>
      </button>

      <Modal
        open={open}
        title="Where should we bring it?"
        onClose={() => setOpen(false)}
      >
        <div className="flex flex-col gap-4 px-5 py-6 sm:px-6">
          <h2 className="font-display text-xl font-medium tracking-tight">
            Where should we bring it?
          </h2>
          <PlaceSearch disabled={pending} onPick={pick} />

          <div className="flex flex-col gap-1.5 border-t border-line pt-4 text-sm text-muted">
            <span>
              Now delivering to <strong className="text-ink">{line}</strong>
            </span>
            {address.name !== DEFAULT_ADDRESS.name && (
              <button
                type="button"
                disabled={pending}
                onClick={() => pick(null)}
                className="self-start font-semibold text-accent-strong hover:underline disabled:opacity-60"
              >
                Back to {DEFAULT_ADDRESS.name}
              </button>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}
