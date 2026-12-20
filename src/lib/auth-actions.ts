"use server";

import { redirect } from "next/navigation";
import { ApiError, fetchApi } from "./api";
import type { AuthFormState } from "./auth-form-state";
import { safeNextPath } from "./next-path";
import { endSession, startSession } from "./session";
import type { Session } from "./types";

const UNREACHABLE = "We can’t reach Leleka right now. Please try again.";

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
  const attempt = state.attempt + 1;
  if (!(error instanceof ApiError)) {
    return { attempt, values, errors: {}, message: UNREACHABLE };
  }
  const errors: Record<string, string> = {};
  const general: string[] = [];
  for (const detail of error.details) {
    const separator = detail.indexOf(": ");
    const field = separator > 0 ? detail.slice(0, separator) : "";
    if (field !== "" && !(field in errors)) {
      errors[field] = detail.slice(separator + 2);
    } else if (field === "") {
      general.push(detail);
    }
  }
  const message =
    Object.keys(errors).length > 0 ? general[0] : (general[0] ?? error.message);
  return { attempt, values, errors, message };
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
