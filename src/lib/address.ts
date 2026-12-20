import { cookies } from "next/headers";
import { cache } from "react";
import { DEFAULT_ADDRESS } from "./address-default";
import type { Place } from "./types";

export const ADDRESS_COOKIE = "leleka_address";

export { DEFAULT_ADDRESS };

export function addressLine(place: Place): string {
  return place.address === "" ? place.name : `${place.name}, ${place.address}`;
}

function isPlace(value: unknown): value is Place {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const place = value as Record<string, unknown>;
  return (
    typeof place.name === "string" &&
    place.name !== "" &&
    typeof place.address === "string" &&
    typeof place.lat === "number" &&
    typeof place.lng === "number" &&
    Math.abs(place.lat) <= 90 &&
    Math.abs(place.lng) <= 180
  );
}

export const currentAddress = cache(async (): Promise<Place> => {
  const saved = (await cookies()).get(ADDRESS_COOKIE)?.value;
  if (saved === undefined) {
    return DEFAULT_ADDRESS;
  }
  try {
    const parsed: unknown = JSON.parse(saved);
    return isPlace(parsed) ? parsed : DEFAULT_ADDRESS;
  } catch {
    return DEFAULT_ADDRESS;
  }
});
