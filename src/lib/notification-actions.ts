"use server";

import { fetchApi } from "./api";
import { EMPTY_INBOX } from "./inbox";
import { sessionToken } from "./session";
import type { Inbox } from "./types";

async function post(path: string): Promise<Inbox> {
  const token = await sessionToken();
  if (token === undefined) {
    return EMPTY_INBOX;
  }
  try {
    return await fetchApi<Inbox>(path, { method: "POST", token });
  } catch {
    return EMPTY_INBOX;
  }
}

export async function readNotification(id: string): Promise<Inbox> {
  return post(`/notifications/${id}/read`);
}

export async function readAllNotifications(): Promise<Inbox> {
  return post("/notifications/read");
}
