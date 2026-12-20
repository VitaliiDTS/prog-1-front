"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { ADDRESS_COOKIE } from "./address";
import { fetchApi } from "./api";
import type { Place } from "./types";

const YEAR_SECONDS = 365 * 24 * 60 * 60;

export async function searchPlaces(query: string): Promise<Place[]> {
  const q = query.trim();
  if (q.length < 3) {
    return [];
  }
  try {
    return await fetchApi<Place[]>("/places", { query: { q } });
  } catch {
    return [];
  }
}

export async function chooseAddress(place: Place): Promise<void> {
  (await cookies()).set(ADDRESS_COOKIE, JSON.stringify(place), {
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: YEAR_SECONDS,
  });
  revalidatePath("/", "layout");
}

export async function forgetAddress(): Promise<void> {
  (await cookies()).delete(ADDRESS_COOKIE);
  revalidatePath("/", "layout");
}
