"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "hancok:cart";
const EMPTY = [];

let listeners = new Set();
let cache = EMPTY;
let loaded = false;

const readCart = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored) ? stored : EMPTY;
  } catch {
    return EMPTY;
  }
};

const getSnapshot = () => {
  if (!loaded) {
    cache = readCart();
    loaded = true;
  }
  return cache;
};

const getServerSnapshot = () => EMPTY;

const subscribe = (listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const setCart = (next) => {
  cache = next;
  loaded = true;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* localStorage may be unavailable */
  }
  listeners.forEach((listener) => listener());
};

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addToCart = (product) => {
    const id = product.img;
    const current = getSnapshot();
    const existing = current.find((item) => item.id === id);
    const next = existing
      ? current.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item,
        )
      : [...current, { id, title: product.title, img: product.img, qty: 1 }];
    setCart(next);
  };

  const count = useMemo(
    () => items.reduce((total, item) => total + item.qty, 0),
    [items],
  );

  const value = useMemo(() => ({ items, count, addToCart }), [items, count]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
