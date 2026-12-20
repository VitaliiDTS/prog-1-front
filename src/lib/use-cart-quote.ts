"use client";

import { useEffect, useState } from "react";
import type { Cart } from "./cart";
import { quoteCart } from "./order-actions";
import type { CartQuote } from "./types";

export interface CartQuoteState {
  quote: CartQuote | null;
  message?: string;
  loading: boolean;
}

interface Answer {
  key: string;
  quote: CartQuote | null;
  message?: string;
}

export function useCartQuote(
  cart: Cart | null,
  usePoints = 0,
): CartQuoteState {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const key = JSON.stringify({ cart, usePoints });

  useEffect(() => {
    if (cart === null) {
      return;
    }
    let current = true;
    void quoteCart(cart, usePoints).then((result) => {
      if (current) {
        setAnswer({ key, ...result });
      }
    });
    return () => {
      current = false;
    };
  }, [cart, key, usePoints]);

  if (cart === null) {
    return { quote: null, loading: false };
  }
  if (answer === null || answer.key !== key) {
    return { quote: null, loading: true };
  }
  return { quote: answer.quote, message: answer.message, loading: false };
}
