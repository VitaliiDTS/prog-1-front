import { notFound } from "next/navigation";
import { cache } from "react";
import { fetchApi } from "./api";
import { requireUser, sessionToken } from "./session";
import type { Order, User } from "./types";

export async function requireAdmin(returnTo: string): Promise<User> {
  const user = await requireUser(returnTo);
  if (user.role !== "admin") {
    notFound();
  }
  return user;
}

export const getBoard = cache(async (): Promise<Order[]> => {
  const token = await sessionToken();
  if (token === undefined) {
    return [];
  }
  return fetchApi<Order[]>("/admin/orders", { token });
});

export const getUsers = cache(async (): Promise<User[]> => {
  const token = await sessionToken();
  if (token === undefined) {
    return [];
  }
  return fetchApi<User[]>("/users", { token });
});
