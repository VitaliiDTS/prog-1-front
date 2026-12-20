"use server";

import { revalidatePath } from "next/cache";
import { fetchApi } from "./api";
import { sessionToken } from "./session";

export async function setFavorite(
  restaurantId: string,
  favorite: boolean,
): Promise<boolean> {
  const token = await sessionToken();
  if (token === undefined) {
    return false;
  }
  await fetchApi(`/restaurants/${encodeURIComponent(restaurantId)}/favorite`, {
    method: favorite ? "PUT" : "DELETE",
    token,
  });
  revalidatePath("/", "layout");
  return favorite;
}
