"use server";

import { revalidatePath } from "next/cache";
import { ApiError, fetchApi } from "./api";
import { sessionToken } from "./session";
import type { PlusPurchase } from "./types";

export async function buyPlus(approved: boolean): Promise<PlusPurchase> {
  const token = await sessionToken();
  if (token === undefined) {
    return {
      bought: false,
      message: "Your session has ended. Sign in again.",
      plusUntil: null,
    };
  }
  try {
    const purchase = await fetchApi<PlusPurchase>("/loyalty/plus", {
      method: "POST",
      token,
      body: { approved },
    });
    revalidatePath("/", "layout");
    return purchase;
  } catch (error) {
    return {
      bought: false,
      message:
        error instanceof ApiError
          ? error.message
          : "We can’t reach Leleka right now. Please try again.",
      plusUntil: null,
    };
  }
}
