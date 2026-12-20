"use server";

import { revalidatePath } from "next/cache";
import { fetchApi } from "./api";
import { formProblem } from "./form-errors";
import type { ReviewFormState } from "./review-state";
import { sessionToken } from "./session";
import type { Review } from "./types";

export async function leaveReview(
  state: ReviewFormState,
  formData: FormData,
): Promise<ReviewFormState> {
  const attempt = state.attempt + 1;
  const orderId = String(formData.get("orderId") ?? "");
  const rating = Number(formData.get("rating") ?? 0);
  const text = String(formData.get("text") ?? "").trim();
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return {
      attempt,
      saved: false,
      errors: { rating: "Pick one to five stars" },
    };
  }
  const token = await sessionToken();
  if (token === undefined) {
    return {
      attempt,
      saved: false,
      errors: {},
      message: "Your session has ended. Sign in again.",
    };
  }
  try {
    await fetchApi<Review>(`/orders/${orderId}/review`, {
      method: "POST",
      token,
      body: { rating, text },
    });
  } catch (error) {
    return { attempt, saved: false, ...formProblem(error) };
  }
  revalidatePath(`/orders/${orderId}`);
  revalidatePath("/", "layout");
  return { attempt, saved: true, errors: {} };
}
