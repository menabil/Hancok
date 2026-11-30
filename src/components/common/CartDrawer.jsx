"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/common/CartProvider";

const formatPrice = (value) => `$${value.toFixed(2)}`;

export const CartDrawer = () => {
  const {
    items,
    count,
    total,
    isOpen,
    closeCart,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeCart();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  return (
    <div
      className={`fixed inset-0 z-[60] ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[380px] flex-col bg-ink-900 shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-[20px] py-[20px]">
          <h2 className="font-barlow text-[22px] font-semibold uppercase tracking-[2px] text-white">
            Your Cart <span className="text-brand">({count})</span>
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="text-[20px] text-white transition-colors duration-300 hover:text-brand"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-[20px] py-[20px]">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <i className="fa-solid fa-cart-shopping mb-[15px] text-[40px] text-muted" />
              <p className="font-oswald text-[16px] text-muted">
                Your cart is empty.
              </p>
            </div>
          ) : (
            <ul className="space-y-[15px]">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-[15px] border-b border-white/10 pb-[15px]"
                >
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={66}
                    height={90}
                    className="h-auto w-[66px] object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <h3 className="font-barlow text-[16px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="py-[5px] font-oswald text-[14px] text-brand">
                      {formatPrice(item.price)}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-white/20">
                        <button
                          type="button"
                          onClick={() => decreaseQty(item.id)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="px-[10px] py-[2px] text-white transition-colors hover:text-brand"
                        >
                          <i className="fa-solid fa-minus" />
                        </button>
                        <span className="min-w-[28px] text-center font-oswald text-[14px] text-white">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => increaseQty(item.id)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="px-[10px] py-[2px] text-white transition-colors hover:text-brand"
                        >
                          <i className="fa-solid fa-plus" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.title} from cart`}
                        className="text-[14px] text-muted transition-colors hover:text-brand"
                      >
                        <i className="fa-solid fa-trash" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-white/10 px-[20px] py-[20px]">
          <div className="mb-[15px] flex items-center justify-between font-oswald text-[16px]">
            <span className="text-muted">Subtotal</span>
            <span className="text-white">{formatPrice(total)}</span>
          </div>
          <Button className="w-full" disabled={items.length === 0}>
            Checkout
          </Button>
        </div>
      </aside>
    </div>
  );
};
