"use client";

import { useState, useTransition } from "react";
import { setFavorite } from "@/lib/favorite-actions";

interface FavoriteHeartProps {
  restaurantId: string;
  restaurantName: string;
  favorite: boolean;
  className?: string;
}

export function FavoriteHeart({
  restaurantId,
  restaurantName,
  favorite,
  className = "",
}: FavoriteHeartProps) {
  const [saved, setSaved] = useState(favorite);
  const [pending, startTransition] = useTransition();

  const toggle = () => {
    const next = !saved;
    setSaved(next);
    startTransition(async () => {
      try {
        await setFavorite(restaurantId, next);
      } catch {
        setSaved(!next);
      }
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${restaurantName} from favourites`
          : `Add ${restaurantName} to favourites`
      }
      className={`flex size-10 items-center justify-center rounded-full border border-edge bg-white hover:bg-sand disabled:opacity-60 ${className}`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden="true"
        className={saved ? "text-accent" : "text-muted"}
      >
        <path d="M12 20.3 4.6 13a4.7 4.7 0 0 1 6.6-6.7l.8.8.8-.8A4.7 4.7 0 0 1 19.4 13z" />
      </svg>
    </button>
  );
}
