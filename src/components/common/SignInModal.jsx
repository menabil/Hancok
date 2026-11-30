"use client";

import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useSession } from "@/components/common/SessionProvider";
import { useFocusTrap } from "@/lib/useFocusTrap";

export const SignInModal = ({ onClose }) => {
  const { signIn } = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const panelRef = useRef(null);

  useFocusTrap(panelRef, true);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(true);
      return;
    }

    signIn({ name: trimmedName, email: trimmedEmail });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center px-[15px]"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in"
    >
      <div onClick={onClose} className="absolute inset-0 bg-black/70" />

      <div ref={panelRef} tabIndex={-1} className="relative w-full max-w-[400px] bg-ink-900 p-[30px] shadow-xl outline-none">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign in"
          className="absolute right-[15px] top-[15px] text-[18px] text-white transition-colors duration-300 hover:text-brand"
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <h2 className="pb-[20px] font-barlow text-[24px] font-semibold uppercase tracking-[2px] text-white">
          Sign In
        </h2>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[15px]">
          <label className="flex flex-col gap-[6px] font-oswald text-[14px] text-muted">
            Name
            <input
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (error) setError(false);
              }}
              aria-invalid={error}
              className="border border-white/15 bg-ink-800 px-[12px] py-[10px] font-oswald text-[15px] text-white outline-none transition-colors focus:border-brand"
            />
          </label>

          <label className="flex flex-col gap-[6px] font-oswald text-[14px] text-muted">
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError(false);
              }}
              aria-invalid={error}
              className="border border-white/15 bg-ink-800 px-[12px] py-[10px] font-oswald text-[15px] text-white outline-none transition-colors focus:border-brand"
            />
          </label>

          {error && (
            <p role="status" className="font-oswald text-[13px] text-brand">
              Please enter your name and a valid email.
            </p>
          )}

          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
};
