import type { PartDraft } from "./admin-drafts";
import type { MenuComponent } from "./types";

export function includes(component: MenuComponent, id: string): boolean {
  return (
    component.id === id ||
    (component.type === "COMBO" &&
      component.parts.some((part) => includes(part.component, id)))
  );
}

export function comboPrice(
  parts: PartDraft[],
  dishes: MenuComponent[],
  discountPercent: number,
): string {
  const prices = new Map(
    dishes.map((dish) => [dish.id, Math.round(Number(dish.price) * 100)]),
  );
  const full = parts.reduce(
    (sum, part) => sum + (prices.get(part.componentId) ?? 0) * part.quantity,
    0,
  );
  const discount = Math.floor((full * discountPercent + 50) / 100);
  return ((full - discount) / 100).toFixed(2);
}
