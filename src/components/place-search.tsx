"use client";

import { useState, useTransition } from "react";
import { searchPlaces } from "@/lib/address-actions";
import type { Place } from "@/lib/types";

interface PlaceSearchProps {
  disabled?: boolean;
  onPick: (place: Place) => void;
}

export function PlaceSearch({ disabled = false, onPick }: PlaceSearchProps) {
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<Place[] | null>(null);
  const [searching, startTransition] = useTransition();
  const busy = disabled || searching;

  const search = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      setFound(await searchPlaces(query));
    });
  };

  return (
    <>
      <form onSubmit={search} className="flex gap-2">
        <input
          type="search"
          name="place"
          aria-label="Address"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Street and house number in Lviv"
          className="min-h-12 min-w-0 flex-1 rounded-2xl border border-edge bg-white px-4 outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={busy || query.trim().length < 3}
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
                disabled={busy}
                onClick={() => onPick(place)}
                className="flex w-full flex-col rounded-2xl px-4 py-3 text-left hover:bg-sand disabled:opacity-60"
              >
                <span className="font-semibold">{place.name}</span>
                <span className="text-sm text-muted">{place.address}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
