"use server";

import { revalidatePath } from "next/cache";
import { fetchApi } from "./api";
import { formProblem } from "./form-errors";
import type { ProfileFormState } from "./profile-state";
import { sessionToken } from "./session";
import type { User } from "./types";

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function updateProfile(
  state: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const values = { name: text(formData, "name"), phone: text(formData, "phone") };
  const token = await sessionToken();
  if (token === undefined) {
    return {
      attempt: state.attempt + 1,
      saved: false,
      values,
      errors: {},
      message: "Your session has ended. Sign in again.",
    };
  }
  try {
    await fetchApi<User>("/auth/me", { method: "PATCH", token, body: values });
  } catch (error) {
    return {
      attempt: state.attempt + 1,
      saved: false,
      values,
      ...formProblem(error),
    };
  }
  revalidatePath("/", "layout");
  return { attempt: state.attempt + 1, saved: true, values, errors: {} };
}
