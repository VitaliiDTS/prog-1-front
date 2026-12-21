"use client";

import { useState, useTransition } from "react";
import { setDishAvailable } from "@/lib/admin-actions";
import { formatPrice } from "@/lib/format";
import type { MenuComponent } from "@/lib/types";

export function AdminDishToggle({ dish }: { dish: MenuComponent }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string>();

  const toggle = () => {
    setMessage(undefined);
    startTransition(async () => {
      const result = await setDishAvailable(dish.id, !dish.available);
      if (!result.ok) {
        setMessage(result.message);
      }
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[20px] bg-white px-5 py-3.5 shadow-flat">
      <span className={dish.available ? undefined : "text-muted line-through"}>
        {dish.name}
      </span>
      <span className="text-sm text-muted tabular-nums">
        {formatPrice(dish.price)}
      </span>
      {message !== undefined && (
        <span role="alert" className="text-sm text-accent-strong">
          {message}
        </span>
      )}
      <button
        type="button"
        disabled={pending}
        onClick={toggle}
        aria-pressed={dish.available}
        className="ml-auto min-h-10 rounded-full border border-edge px-3.5 text-sm font-semibold hover:bg-sand disabled:opacity-60"
      >
        {dish.available ? "Take off the menu" : "Put back on"}
      </button>
    </div>
  );
}
