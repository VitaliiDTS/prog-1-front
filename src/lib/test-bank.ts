import { ApiError, fetchApi } from "./api";
import type { TestBankPayment } from "./types";

export async function getTestBankPayment(
  ref: string,
): Promise<TestBankPayment | null> {
  try {
    return await fetchApi<TestBankPayment>(
      `/test-bank/${encodeURIComponent(ref)}`,
    );
  } catch (error) {
    if (error instanceof ApiError && [400, 404].includes(error.status)) {
      return null;
    }
    throw error;
  }
}
