import { PRICE_LEVELS } from "./format";

export const MAX_SEARCH_LENGTH = 100;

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
