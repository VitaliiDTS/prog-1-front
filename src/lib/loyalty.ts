import { cache } from "react";
import { ApiError, fetchApi } from "./api";
import { sessionToken } from "./session";
import type { Loyalty } from "./types";

export const getLoyalty = cache(async (): Promise<Loyalty | null> => {
  const token = await sessionToken();
  if (token === undefined) {
    return null;
  }
  try {
    return await fetchApi<Loyalty>("/loyalty", { token });
  } catch (error) {
    if (error instanceof ApiError) {
      return null;
    }
    throw error;
  }
});
