"use server";

import { redirect } from "next/navigation";
import { fetchApi } from "./api";
import type { AuthFormState } from "./auth-form-state";
import { formProblem } from "./form-errors";
import { safeNextPath } from "./next-path";
import { endSession, startSession } from "./session";
import type { Session } from "./types";

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function keep(formData: FormData, names: string[]): Record<string, string> {
  const values: Record<string, string> = {};
  for (const name of names) {
    values[name] = text(formData, name);
  }
  return values;
}

function failure(
  state: AuthFormState,
  error: unknown,
  values: Record<string, string>,
): AuthFormState {
  return { attempt: state.attempt + 1, values, ...formProblem(error) };
}

export async function signIn(
  state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const destination = safeNextPath(formData.get("next")) ?? "/";
  try {
    const session = await fetchApi<Session>("/auth/login", {
      method: "POST",
      body: {
        email: text(formData, "email"),
        password: text(formData, "password"),
      },
    });
    await startSession(session);
  } catch (error) {
    return failure(state, error, keep(formData, ["email"]));
  }
  redirect(destination);
}

export async function signUp(
  state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const destination = safeNextPath(formData.get("next")) ?? "/";
  const phone = text(formData, "phone");
  try {
    const session = await fetchApi<Session>("/auth/register", {
      method: "POST",
      body: {
        email: text(formData, "email"),
        password: text(formData, "password"),
        name: text(formData, "name"),
        ...(phone === "" ? {} : { phone }),
      },
    });
    await startSession(session);
  } catch (error) {
    return failure(state, error, keep(formData, ["email", "name", "phone"]));
  }
  redirect(destination);
}

export async function signOut(): Promise<void> {
  await endSession();
  redirect("/");
}
