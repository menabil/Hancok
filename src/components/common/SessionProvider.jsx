"use client";

import React, { createContext, useContext, useEffect, useMemo } from "react";
import { createLocalStore } from "@/lib/localStore";

const userStore = createLocalStore("hancok:user", null);
const localeStore = createLocalStore("hancok:locale", "en");

const SessionContext = createContext(null);

export const SessionProvider = ({ children }) => {
  const user = userStore.useStore();
  const locale = localeStore.useStore();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(
    () => ({
      user,
      locale,
      signIn: (profile) => userStore.set(profile),
      signOut: () => userStore.set(null),
      setLocale: (next) => localeStore.set(next),
    }),
    [user, locale],
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
};
