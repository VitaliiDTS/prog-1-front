"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/modal";
import {
  chooseAddress,
  forgetAddress,
  searchPlaces,
} from "@/lib/address-actions";
import { DEFAULT_ADDRESS } from "@/lib/address-default";
import type { Place } from "@/lib/types";

interface AddressPickerProps {
  address: Place;
  line: string;
}

export function AddressPicker({ address, line }: AddressPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<Place[] | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const search = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      setFound(await searchPlaces(query));
    });
  };

  const pick = (place: Place | null) => {
    startTransition(async () => {
      await (place === null ? forgetAddress() : chooseAddress(place));
      setOpen(false);
      setFound(null);
      setQuery("");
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
          <form onSubmit={search} className="flex gap-2">
            <input
              type="search"
              name="place"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Street and house number in Lviv"
              className="min-h-12 flex-1 rounded-2xl border border-edge bg-white px-4 outline-none focus:border-accent"
            />
            <button
              type="submit"
              disabled={pending || query.trim().length < 3}
              className="min-h-12 rounded-2xl bg-accent px-5 font-semibold text-white hover:brightness-110 disabled:opacity-60"
            >
              Find
            </button>
          </form>

          {found !== null && found.length === 0 && (
            <p className="text-[15px] text-muted">
              Nothing in Lviv matches that. Try the street and the number.
            </p>
          )}
          {found !== null && found.length > 0 && (
            <ul className="flex max-h-[45vh] flex-col gap-1.5 overflow-y-auto">
              {found.map((place) => (
                <li key={`${place.lat},${place.lng},${place.name}`}>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => pick(place)}
                    className="flex w-full flex-col rounded-2xl px-4 py-3 text-left hover:bg-sand disabled:opacity-60"
                  >
                    <span className="font-semibold">{place.name}</span>
                    <span className="text-sm text-muted">{place.address}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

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
