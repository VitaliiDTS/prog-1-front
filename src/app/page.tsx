import { ApiStatus } from "@/components/api-status";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Food Delivery</h1>
      <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Restaurants in Lviv, their menus, checkout and live courier tracking
        will appear here.
      </p>
      <ApiStatus />
    </main>
  );
}
