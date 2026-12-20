import { PRICE_LEVELS } from "./format";

export const MAX_SEARCH_LENGTH = 100;
export const QUICK_DELIVERY_MINUTES = "30";

type SearchParam = string | string[] | undefined;

export function firstValue(value: SearchParam): string | undefined {
  const first = Array.isArray(value) ? value[0] : value;
  return first?.trim() || undefined;
}

export function searchText(value: SearchParam): string | undefined {
  return firstValue(value)?.slice(0, MAX_SEARCH_LENGTH);
}

export function priceLevel(value: SearchParam): string | undefined {
  const level = firstValue(value);
  return PRICE_LEVELS.map(String).find((known) => known === level);
}

export function maxEta(value: SearchParam): string | undefined {
  const minutes = firstValue(value);
  return minutes === QUICK_DELIVERY_MINUTES ? minutes : undefined;
}

export function sortOrder(value: SearchParam): "name" | undefined {
  return firstValue(value) === "name" ? "name" : undefined;
}
