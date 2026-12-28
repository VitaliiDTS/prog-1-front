"use client";

import { useState } from "react";
import { AdminComboParts } from "@/components/admin-combo-parts";
import { DeleteButton } from "@/components/delete-button";
import { FormAlert } from "@/components/form-alert";
import { FormField } from "@/components/form-field";
import { PhotoField } from "@/components/photo-field";
import { SubmitButton } from "@/components/submit-button";
import { addDish, deleteDish, editDish } from "@/lib/admin-actions";
import {
  formText,
  type ComboDraft,
  type DishDraft,
  type PartDraft,
} from "@/lib/admin-drafts";
import { comboPrice, includes } from "@/lib/combo";
import { formatPrice } from "@/lib/format";
import type { MenuComponent, RestaurantDetail } from "@/lib/types";
import { useAdminAction } from "@/lib/use-admin-action";

interface AdminDishFormProps {
  restaurant: RestaurantDetail;
  type: MenuComponent["type"];
  sectionId: string;
  dish?: MenuComponent;
  onDone: () => void;
}

export function AdminDishForm({
  restaurant,
  type,
  sectionId,
  dish,
  onDone,
}: AdminDishFormProps) {
  const { pending, message, errors, run } = useAdminAction(onDone);
  const combo = dish?.type === "COMBO" ? dish : undefined;
  const item = dish?.type === "ITEM" ? dish : undefined;
  const [photo, setPhoto] = useState(dish?.photo ?? null);
  const [discount, setDiscount] = useState(combo?.discountPercent ?? 0);
  const [parts, setParts] = useState<PartDraft[]>(
    combo?.parts.map((part) => ({
      componentId: part.component.id,
      quantity: part.quantity,
    })) ?? [],
  );
  const dishes = restaurant.menu
    .flatMap((section) => section.components)
    .filter(
      (component) => combo === undefined || !includes(component, combo.id),
    );

  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const entry = {
      sectionId: formText(form, "sectionId"),
      name: formText(form, "name"),
      description: formText(form, "description"),
      photo,
    };
    const weight = formText(form, "weightGrams");
    const draft: DishDraft | ComboDraft =
      type === "COMBO"
        ? { type, ...entry, discountPercent: discount, parts }
        : {
            type,
            ...entry,
            price: formText(form, "price"),
            weightGrams: weight === "" ? null : Number(weight),
          };
    run(() =>
      dish === undefined
        ? addDish(restaurant.id, draft)
        : editDish(dish.id, draft),
    );
  };

  return (
    <form onSubmit={save} className="flex flex-col gap-4">
      <FormAlert message={message} />
      <FormField
        label="Name"
        name="name"
        maxLength={100}
        defaultValue={dish?.name}
        error={errors.name}
      />
      <FormField
        label="Description"
        name="description"
        rows={2}
        maxLength={500}
        optional
        defaultValue={dish?.description}
        error={errors.description}
      />
      <PhotoField value={photo} error={errors.photo} onChange={setPhoto} />
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Section
        <select
          name="sectionId"
          defaultValue={sectionId}
          className="select-field"
        >
          {restaurant.menu.map((section) => (
            <option key={section.id} value={section.id}>
              {section.name}
            </option>
          ))}
        </select>
      </label>

      {type === "ITEM" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Price, ₴"
            name="price"
            type="number"
            min={0.01}
            max={999999.99}
            step={0.01}
            defaultValue={item?.price}
            error={errors.price}
          />
          <FormField
            label="Weight, g"
            name="weightGrams"
            type="number"
            min={1}
            max={20000}
            optional
            defaultValue={item?.weightGrams?.toString()}
            error={errors.weightGrams}
          />
        </div>
      ) : (
        <>
          <AdminComboParts
            dishes={dishes}
            parts={parts}
            error={errors.parts}
            onChange={setParts}
          />
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Discount, %
            <input
              type="number"
              min={0}
              max={100}
              required
              value={Number.isNaN(discount) ? "" : discount}
              onChange={(event) => setDiscount(event.target.valueAsNumber)}
              className="min-h-12 rounded-2xl border border-edge bg-white px-4 text-base font-normal"
            />
          </label>
          <p aria-live="polite" className="rounded-2xl bg-sand px-4 py-3">
            The combo costs{" "}
            <strong className="tabular-nums">
              {formatPrice(comboPrice(parts, dishes, discount || 0))}
            </strong>
          </p>
        </>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <SubmitButton
          pending={pending}
          pendingLabel="Saving…"
          disabled={type === "COMBO" && parts.length === 0}
        >
          {dish === undefined ? "Add to the menu" : "Save changes"}
        </SubmitButton>
        {dish !== undefined && (
          <DeleteButton
            what={dish.name}
            pending={pending}
            onDelete={() => run(() => deleteDish(dish.id))}
          />
        )}
      </div>
    </form>
  );
}
