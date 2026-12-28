"use client";

import { useState } from "react";
import { FoodPicture } from "@/components/food-picture";
import { Modal } from "@/components/modal";
import { QuantityStepper } from "@/components/quantity-stepper";
import { useCart } from "@/components/cart-provider";
import { dishArt, type FoodArt as Art } from "@/lib/artwork";
import { MAX_NOTE_LENGTH } from "@/lib/cart";
import { formatPrice, formatWeight } from "@/lib/format";
import { isPhoto } from "@/lib/photos";
import type { MenuComponent } from "@/lib/types";

interface DishDialogProps {
  component: MenuComponent;
  fallbackArt: Art;
  restaurantId: string;
  restaurantName: string;
  open: boolean;
  onClose: () => void;
}

export function DishDialog({
  component,
  fallbackArt,
  restaurantId,
  restaurantName,
  open,
  onClose,
}: DishDialogProps) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const total = Number(component.price) * quantity;

  const addToOrder = () => {
    add({
      restaurantId,
      restaurantName,
      line: {
        componentId: component.id,
        name: component.name,
        price: component.price,
        quantity,
        note: note.trim(),
      },
    });
    setQuantity(1);
    setNote("");
    onClose();
  };

  return (
    <Modal open={open} title={component.name} onClose={onClose}>
      <div
        className={`relative rounded-t-[24px] ${isPhoto(component.photo) ? "h-64" : "h-44"}`}
      >
        <FoodPicture
          photo={component.photo}
          art={dishArt(component.name, fallbackArt)}
          artSize={130}
          sizes="32rem"
        />
      </div>
      <div className="flex flex-col gap-4 px-6 py-5">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-xl font-medium tracking-tight text-balance">
            {component.name}
          </h2>
          <p className="text-sm">
            <strong className="font-bold">
              {formatPrice(component.price)}
            </strong>
            {component.weightGrams !== null && (
              <span className="text-muted">
                {" "}
                · {formatWeight(component.weightGrams)}
              </span>
            )}
            <span className="text-muted"> · {restaurantName}</span>
          </p>
          {component.description && (
            <p className="text-[15px] text-muted text-pretty">
              {component.description}
            </p>
          )}
          {component.type === "COMBO" && (
            <ul className="text-[15px] text-muted">
              {component.parts.map((part) => (
                <li key={part.component.id}>
                  {part.quantity} × {part.component.name}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="dish-note" className="text-sm font-semibold">
            Note for the kitchen
            <span className="ml-1.5 font-normal text-muted">optional</span>
          </label>
          <textarea
            id="dish-note"
            rows={2}
            maxLength={MAX_NOTE_LENGTH}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Cut it in half, please"
            className="rounded-2xl border border-edge px-4 py-3 text-base"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <QuantityStepper
            value={quantity}
            label={component.name}
            onChange={setQuantity}
          />
          <button
            type="button"
            onClick={addToOrder}
            className="min-h-12 flex-1 rounded-2xl bg-accent px-5 font-semibold text-white hover:brightness-110"
          >
            Add to order · {formatPrice(String(total))}
          </button>
        </div>
      </div>
    </Modal>
  );
}
