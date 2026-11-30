"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "hancok:cart";
const ORDERS_KEY = "hancok:orders";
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
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (product) => {
    const id = product.img;
    const current = getSnapshot();
    const existing = current.find((item) => item.id === id);
    const next = existing
      ? current.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item,
        )
      : [
          ...current,
          {
            id,
            title: product.title,
            img: product.img,
            price: product.price ?? 0,
            qty: 1,
          },
        ];
    setCart(next);
  };

  const removeFromCart = (id) => {
    setCart(getSnapshot().filter((item) => item.id !== id));
  };

  const increaseQty = (id) => {
    setCart(
      getSnapshot().map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  };

  const decreaseQty = (id) => {
    setCart(
      getSnapshot().flatMap((item) => {
        if (item.id !== id) return [item];
        return item.qty > 1 ? [{ ...item, qty: item.qty - 1 }] : [];
      }),
    );
  };

  const count = useMemo(
    () => items.reduce((total, item) => total + item.qty, 0),
    [items],
  );

  const total = useMemo(
    () => items.reduce((sum, item) => sum + (item.price ?? 0) * item.qty, 0),
    [items],
  );

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const placeOrder = () => {
    const current = getSnapshot();
    if (!current.length) return null;

    const order = {
      id: `HNC-${Date.now()}`,
      date: new Date().toISOString(),
      items: current,
      total: current.reduce(
        (sum, item) => sum + (item.price ?? 0) * item.qty,
        0,
      ),
    };

    try {
      const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      orders.push(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      /* localStorage may be unavailable */
    }

    setCart([]);
    return order;
  };

  const value = useMemo(
    () => ({
      items,
      count,
      total,
      isOpen,
      addToCart,
      removeFromCart,
      increaseQty,
      decreaseQty,
      placeOrder,
      openCart,
      closeCart,
    }),
    [items, count, total, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
