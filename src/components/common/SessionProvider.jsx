"use client";

import React, { createContext, useContext, useMemo } from "react";
import { createLocalStore } from "@/lib/localStore";

const userStore = createLocalStore("hancok:user", null);

const SessionContext = createContext(null);

export const SessionProvider = ({ children }) => {
  const user = userStore.useStore();

  const value = useMemo(
    () => ({
      user,
      signIn: (profile) => userStore.set(profile),
      signOut: () => userStore.set(null),
    }),
    [user],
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
