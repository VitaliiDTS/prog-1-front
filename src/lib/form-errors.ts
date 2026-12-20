import { ApiError } from "./api";

export const UNREACHABLE_MESSAGE =
  "We can’t reach Leleka right now. Please try again.";

export interface FormProblem {
  message?: string;
  errors: Record<string, string>;
}

export function formProblem(error: unknown): FormProblem {
  if (!(error instanceof ApiError)) {
    return { errors: {}, message: UNREACHABLE_MESSAGE };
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
  return { errors, message };
}
