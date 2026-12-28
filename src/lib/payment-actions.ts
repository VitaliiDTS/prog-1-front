"use server";

import { redirect } from "next/navigation";
import { ApiError, fetchApi } from "./api";
import { sessionToken } from "./session";
import type { PaymentPage, TestBankPayment } from "./types";

export interface PayState {
  message?: string;
}

export interface TestBankAnswer extends PayState {
  returnUrl?: string;
}

const UNREACHABLE = "We can’t reach Leleka right now. Please try again.";

function reason(error: unknown): string {
  return error instanceof ApiError ? error.message : UNREACHABLE;
}

async function openBankPage(
  path: string,
  fallback: string,
): Promise<PayState> {
  const token = await sessionToken();
  if (token === undefined) {
    return { message: "Your session has ended. Sign in again." };
  }
  let page: PaymentPage;
  try {
    page = await fetchApi<PaymentPage>(path, { method: "POST", token });
  } catch (error) {
    return { message: reason(error) };
  }
  redirect(page.url ?? fallback);
}

export async function payForOrder(orderId: string): Promise<PayState> {
  return openBankPage(
    `/orders/${encodeURIComponent(orderId)}/payment`,
    `/orders/${encodeURIComponent(orderId)}`,
  );
}

export async function payForPlus(): Promise<PayState> {
  return openBankPage("/loyalty/plus", "/account/loyalty");
}

export async function decideTestPayment(
  paymentRef: string,
  approved: boolean,
): Promise<TestBankAnswer> {
  try {
    const { returnUrl } = await fetchApi<TestBankPayment>(
      `/test-bank/${encodeURIComponent(paymentRef)}`,
      { method: "POST", body: { approved } },
    );
    return { returnUrl };
  } catch (error) {
    return { message: reason(error) };
  }
}
