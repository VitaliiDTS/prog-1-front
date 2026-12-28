"use client";

import { setDishAvailable } from "@/lib/admin-actions";
import { formatPrice } from "@/lib/format";
import type { MenuComponent } from "@/lib/types";
import { useAdminAction } from "@/lib/use-admin-action";

interface AdminDishRowProps {
  dish: MenuComponent;
  onEdit: () => void;
}

export function AdminDishRow({ dish, onEdit }: AdminDishRowProps) {
  const { pending, message, run } = useAdminAction();
  const partIsOff =
    dish.type === "COMBO" &&
    dish.parts.some((part) => !part.component.available);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[20px] bg-white px-5 py-3.5 shadow-flat">
      <span className={dish.available ? undefined : "text-muted line-through"}>
        {dish.name}
      </span>
      <span className="text-sm text-muted tabular-nums">
        {formatPrice(dish.price)}
      </span>
      {dish.type === "COMBO" && (
        <span className="rounded-full bg-sand px-2.5 py-1 text-[13px] font-semibold">
          {dish.discountPercent > 0
            ? `Combo −${dish.discountPercent}%`
            : "Combo"}
        </span>
      )}
      {partIsOff && (
        <span className="text-sm text-muted">
          Something in it is off the menu
        </span>
      )}
      {message !== undefined && (
        <span role="alert" className="text-sm text-accent-strong">
          {message}
        </span>
      )}
      <span className="ml-auto flex gap-2">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${dish.name}`}
          className="min-h-10 rounded-full border border-edge px-3.5 text-sm font-semibold hover:bg-sand"
        >
          Edit
        </button>
        <button
          type="button"
          disabled={pending || partIsOff}
          onClick={() => run(() => setDishAvailable(dish.id, !dish.available))}
          aria-pressed={dish.available}
          className="min-h-10 rounded-full border border-edge px-3.5 text-sm font-semibold hover:bg-sand disabled:opacity-60"
        >
          {dish.available ? "Take off the menu" : "Put back on"}
        </button>
      </span>
    </div>
  );
}
