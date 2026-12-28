"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { DishDialog } from "@/components/dish-dialog";
import { FoodPicture } from "@/components/food-picture";
import { dishArt, type FoodArt as Art } from "@/lib/artwork";
import { formatPrice, formatWeight } from "@/lib/format";
import type { MenuComponent } from "@/lib/types";

interface MenuComponentCardProps {
  component: MenuComponent;
  fallbackArt: Art;
  restaurantId: string;
  restaurantName: string;
}

export function MenuComponentCard({
  component,
  fallbackArt,
  restaurantId,
  restaurantName,
}: MenuComponentCardProps) {
  const [open, setOpen] = useState(false);
  const { cart } = useCart();
  const discounted =
    component.type === "COMBO" && component.price !== component.fullPrice;
  const inCart =
    cart?.restaurantId === restaurantId
      ? (cart.lines.find((line) => line.componentId === component.id)
          ?.quantity ?? 0)
      : 0;

  return (
    <>
      <article
        className={`relative flex gap-3.5 rounded-[18px] bg-white p-3.5 shadow-flat ${
          component.available ? "" : "opacity-60"
        }`}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h3 className="leading-snug font-semibold">
            {component.available ? (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="text-left after:absolute after:inset-0 after:rounded-[18px] after:content-['']"
              >
                {component.name}
                <span className="sr-only"> — open the details</span>
              </button>
            ) : (
              component.name
            )}
          </h3>
          {component.description && (
            <p className="line-clamp-3 text-[13px] leading-snug text-muted">
              {component.description}
            </p>
          )}
          {component.type === "COMBO" && (
            <ul className="text-[13px] leading-snug text-muted">
              {component.parts.map((part) => (
                <li key={part.component.id}>
                  {part.quantity} × {part.component.name}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-auto pt-1 text-sm">
            <strong
              className={`font-bold ${discounted ? "text-accent-strong" : ""}`}
            >
              {formatPrice(component.price)}
            </strong>
            {discounted && (
              <del className="ml-1.5 text-muted">
                <span className="sr-only">Full price </span>
                {formatPrice(component.fullPrice)}
              </del>
            )}
            {component.weightGrams !== null && (
              <span className="text-muted">
                {" "}
                · {formatWeight(component.weightGrams)}
              </span>
            )}
          </p>
          {!component.available && (
            <p className="text-[13px] font-semibold text-muted">
              Not available right now
            </p>
          )}
        </div>
        <div className="relative size-26 flex-none rounded-2xl">
          <FoodPicture
            photo={component.photo}
            art={dishArt(component.name, fallbackArt)}
            artSize={84}
            sizes="10rem"
          />
          {component.type === "COMBO" && component.discountPercent > 0 && (
            <span className="absolute top-2 left-2 rounded-lg bg-accent px-2 py-0.5 text-xs font-bold text-white">
              −{component.discountPercent}%
            </span>
          )}
          {inCart > 0 && (
            <span className="absolute -right-1.5 -bottom-1.5 flex size-7 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
              {inCart}
              <span className="sr-only"> in your cart</span>
            </span>
          )}
        </div>
      </article>
      <DishDialog
        component={component}
        fallbackArt={fallbackArt}
        restaurantId={restaurantId}
        restaurantName={restaurantName}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
