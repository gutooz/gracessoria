"use client";

import { useEffect, useMemo, useState } from "react";
import { allProducts, type Product } from "@/data/products";

type CartLine = {
  productId: string;
  quantity: number;
};

const CART_KEY = "gracessoria-cart";
const FAVORITES_KEY = "gracessoria-favorites";

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useStore() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      setCart(readStorage<CartLine[]>(CART_KEY, []));
      setFavorites(readStorage<string[]>(FAVORITES_KEY, []));
      setIsReady(true);
    });
  }, []);

  useEffect(() => {
    if (isReady) window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, isReady]);

  useEffect(() => {
    if (isReady) {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  }, [favorites, isReady]);

  const lines = useMemo(
    () =>
      cart
        .map((line) => {
          const product = allProducts.find((item) => item.id === line.productId);
          return product ? { ...line, product } : null;
        })
        .filter(Boolean) as { productId: string; quantity: number; product: Product }[],
    [cart],
  );

  const totalItems = lines.reduce((total, line) => total + line.quantity, 0);
  const subtotal = lines.reduce(
    (total, line) => total + line.product.price * line.quantity,
    0,
  );
  const shipping = subtotal > 0 && subtotal < 299 ? 29.9 : 0;
  const total = subtotal + shipping;

  function addToCart(productId: string, quantity = 1) {
    setCart((current) => {
      const existing = current.find((line) => line.productId === productId);
      if (existing) {
        return current.map((line) =>
          line.productId === productId
            ? { ...line, quantity: line.quantity + quantity }
            : line,
        );
      }
      return [...current, { productId, quantity }];
    });
  }

  function setQuantity(productId: string, quantity: number) {
    setCart((current) =>
      current
        .map((line) =>
          line.productId === productId
            ? { ...line, quantity: Math.max(1, quantity) }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }

  function removeFromCart(productId: string) {
    setCart((current) => current.filter((line) => line.productId !== productId));
  }

  function clearCart() {
    setCart([]);
  }

  function toggleFavorite(productId: string) {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }

  return {
    cart,
    lines,
    favorites,
    isReady,
    totalItems,
    subtotal,
    shipping,
    total,
    addToCart,
    setQuantity,
    removeFromCart,
    clearCart,
    toggleFavorite,
  };
}
