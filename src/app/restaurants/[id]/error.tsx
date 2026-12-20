"use client";

import Link from "next/link";
import { StorkMessage } from "@/components/stork-message";

interface RestaurantErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function RestaurantError({ retry }: RestaurantErrorProps) {
  return (
    <main className="page-container flex flex-1 flex-col pt-7 pb-18">
      <StorkMessage
        pose="sleep"
        title="This restaurant is unavailable right now"
        alert
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => retry()}
              className="min-h-12 rounded-2xl bg-accent px-5.5 font-semibold text-white hover:brightness-110"
            >
              Try again
            </button>
            <Link
              href="/"
              className="flex min-h-12 items-center rounded-2xl border border-edge px-5.5 font-semibold"
            >
              All restaurants
            </Link>
          </div>
        }
      >
        <p>We couldn’t load its menu. Please try again in a moment.</p>
      </StorkMessage>
    </main>
  );
}
