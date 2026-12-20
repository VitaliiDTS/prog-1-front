import { cache } from "react";
import { ApiError, fetchApi } from "./api";
import { sessionToken } from "./session";
import type { Inbox } from "./types";

export const EMPTY_INBOX: Inbox = { items: [], unread: 0 };

export const getInbox = cache(async (): Promise<Inbox> => {
  const token = await sessionToken();
  if (token === undefined) {
    return EMPTY_INBOX;
  }
  try {
    return await fetchApi<Inbox>("/notifications", { token });
  } catch (error) {
    if (error instanceof ApiError) {
      return EMPTY_INBOX;
    }
    throw error;
  }
});
