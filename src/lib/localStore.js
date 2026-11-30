"use client";

import { useSyncExternalStore } from "react";

/**
 * Creates a tiny localStorage-backed external store that is safe for
 * server rendering (returns the fallback on the server) and works with
 * useSyncExternalStore so hydration stays consistent.
 * @param {string} key localStorage key
 * @param {*} fallback value used on the server / when nothing is stored
 */
export const createLocalStore = (key, fallback) => {
  const listeners = new Set();
  let cache = fallback;
  let loaded = false;

  const read = () => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  };

  const getSnapshot = () => {
    if (!loaded) {
      cache = read();
      loaded = true;
    }
    return cache;
  };

  const getServerSnapshot = () => fallback;

  const subscribe = (listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  const set = (value) => {
    cache = value;
    loaded = true;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* localStorage may be unavailable */
    }
    listeners.forEach((listener) => listener());
  };

  const useStore = () =>
    useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return { useStore, get: getSnapshot, set };
};
