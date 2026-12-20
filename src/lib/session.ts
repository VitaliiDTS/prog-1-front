import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { ApiError, fetchApi } from "./api";
import type { Session, User } from "./types";

export const SESSION_COOKIE = "leleka_session";

export async function sessionToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function startSession(session: Session): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, session.accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: session.expiresIn,
  });
}

export async function endSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export const currentUser = cache(async (): Promise<User | null> => {
  const token = await sessionToken();
  if (token === undefined) {
    return null;
  }
  try {
    return await fetchApi<User>("/auth/me", { token });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }
    throw error;
  }
});

export async function requireUser(returnTo: string): Promise<User> {
  const user = await currentUser();
  if (user === null) {
    redirect(`/sign-in?next=${encodeURIComponent(returnTo)}`);
  }
  return user;
}
