"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { type Cart, type CartLine, MAX_QUANTITY } from "@/lib/cart";
import {
  hydrated,
  notHydrated,
  readCart,
  serverCart,
  subscribeToCart,
  subscribeToHydration,
  writeCart,
} from "@/lib/cart-store";

export interface AddToCart {
  restaurantId: string;
  restaurantName: string;
  line: CartLine;
}

interface CartContextValue {
  cart: Cart | null;
  ready: boolean;
  pending: AddToCart | null;
  add: (item: AddToCart) => void;
  replaceWith: (item: AddToCart) => void;
  replaceCart: (cart: Cart) => void;
  dismissPending: () => void;
  setQuantity: (componentId: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function started(item: AddToCart): Cart {
  return {
    restaurantId: item.restaurantId,
    restaurantName: item.restaurantName,
    lines: [item.line],
  };
}

function withLine(cart: Cart, line: CartLine): Cart {
  const known = cart.lines.some(
    (candidate) => candidate.componentId === line.componentId,
  );
  if (!known) {
    return { ...cart, lines: [...cart.lines, line] };
  }
  return {
    ...cart,
    lines: cart.lines.map((candidate) =>
      candidate.componentId === line.componentId
        ? {
            ...candidate,
            quantity: Math.min(
              MAX_QUANTITY,
              candidate.quantity + line.quantity,
            ),
            note: line.note === "" ? candidate.note : line.note,
          }
        : candidate,
    ),
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(subscribeToCart, readCart, serverCart);
  const ready = useSyncExternalStore(
    subscribeToHydration,
    hydrated,
    notHydrated,
  );
  const [pending, setPending] = useState<AddToCart | null>(null);

  const replaceWith = useCallback((item: AddToCart) => {
    setPending(null);
    writeCart(started(item));
  }, []);

  const replaceCart = useCallback((next: Cart) => {
    setPending(null);
    writeCart(next);
  }, []);

  const add = useCallback((item: AddToCart) => {
    const current = readCart();
    if (current === null) {
      writeCart(started(item));
      return;
    }
    if (current.restaurantId !== item.restaurantId) {
      setPending(item);
      return;
    }
    writeCart(withLine(current, item.line));
  }, []);

  const setQuantity = useCallback((componentId: string, quantity: number) => {
    const current = readCart();
    if (current === null) {
      return;
    }
    const lines = current.lines
      .map((line) =>
        line.componentId === componentId
          ? { ...line, quantity: Math.min(MAX_QUANTITY, quantity) }
          : line,
      )
      .filter((line) => line.quantity > 0);
    writeCart(lines.length === 0 ? null : { ...current, lines });
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      ready,
      pending,
      add,
      replaceWith,
      replaceCart,
      dismissPending: () => setPending(null),
      setQuantity,
      clear: () => writeCart(null),
    }),
    [cart, ready, pending, add, replaceWith, replaceCart, setQuantity],
  );

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (value === null) {
    throw new Error("useCart needs a CartProvider above it");
  }
  return value;
}
