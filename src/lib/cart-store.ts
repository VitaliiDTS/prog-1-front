import { type Cart, isCart } from "./cart";

const STORAGE_KEY = "leleka_cart";

const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cached: Cart | null = null;

function parse(raw: string | null): Cart | null {
  if (raw === null) {
    return null;
  }
  try {
    const value: unknown = JSON.parse(raw);
    return isCart(value) ? value : null;
  } catch {
    return null;
  }
}

function notify(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeToCart(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function readCart(): Cart | null {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parse(raw);
  }
  return cached;
}

export function serverCart(): null {
  return null;
}

export function writeCart(cart: Cart | null): void {
  if (cart === null) {
    window.localStorage.removeItem(STORAGE_KEY);
  } else {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }
  notify();
}

export function subscribeToHydration(): () => void {
  return () => undefined;
}

export const hydrated = () => true;
export const notHydrated = () => false;
