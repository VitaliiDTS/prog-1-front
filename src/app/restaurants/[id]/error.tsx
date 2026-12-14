"use client";

interface RestaurantErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function RestaurantError({ retry }: RestaurantErrorProps) {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-6 py-12">
      <p role="alert" className="text-red-700 dark:text-red-400">
        This restaurant is unavailable right now.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="self-start text-sm underline"
      >
        Try again
      </button>
    </main>
  );
}
