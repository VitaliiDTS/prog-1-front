"use client";

import { QuantityStepper } from "@/components/quantity-stepper";
import type { PartDraft } from "@/lib/admin-drafts";
import { formatPrice } from "@/lib/format";
import type { MenuComponent } from "@/lib/types";

interface AdminComboPartsProps {
  dishes: MenuComponent[];
  parts: PartDraft[];
  error?: string;
  onChange: (parts: PartDraft[]) => void;
}

export function AdminComboParts({
  dishes,
  parts,
  error,
  onChange,
}: AdminComboPartsProps) {
  const chosen = new Set(parts.map((part) => part.componentId));

  const setQuantity = (componentId: string, quantity: number) => {
    onChange(
      parts
        .map((part) =>
          part.componentId === componentId ? { componentId, quantity } : part,
        )
        .filter((part) => part.quantity > 0),
    );
  };

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1.5 text-sm font-semibold">What is inside</legend>
      {parts.length > 0 && (
        <ul className="flex flex-col gap-2">
          {parts.map((part) => {
            const dish = dishes.find(({ id }) => id === part.componentId);
            return (
              dish !== undefined && (
                <li
                  key={dish.id}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="flex min-w-0 flex-col leading-tight">
                    {dish.name}
                    <span className="text-sm text-muted">
                      {formatPrice(dish.price)}
                    </span>
                  </span>
                  <QuantityStepper
                    value={part.quantity}
                    label={dish.name}
                    min={0}
                    onChange={(quantity) => setQuantity(dish.id, quantity)}
                  />
                </li>
              )
            );
          })}
        </ul>
      )}
      <select
        value=""
        aria-label="Add a dish to the combo"
        onChange={(event) =>
          onChange([...parts, { componentId: event.target.value, quantity: 1 }])
        }
        className="select-field"
      >
        <option value="">Add a dish…</option>
        {dishes
          .filter((dish) => !chosen.has(dish.id))
          .map((dish) => (
            <option key={dish.id} value={dish.id}>
              {dish.name} · {formatPrice(dish.price)}
            </option>
          ))}
      </select>
      {error !== undefined && (
        <p className="text-sm font-medium text-accent-strong">{error}</p>
      )}
    </fieldset>
  );
}
