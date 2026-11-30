"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/components/common/CartProvider";
import { siteConfig } from "@/constants/site";
import { gameProducts, accessoryProducts } from "@/constants/catalog";
import { useFocusTrap } from "@/lib/useFocusTrap";

const resolveSectionHref = (href) => (href === "/" ? "#banner" : href);

export const SearchOverlay = ({ onClose }) => {
  const { addToCart } = useCart();
  const [query, setQuery] = useState("");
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

  const { sections, products } = useMemo(() => {
    const term = query.trim().toLowerCase();
    const uniqueProducts = [...gameProducts, ...accessoryProducts].filter(
      (product, index, list) =>
        list.findIndex((item) => item.img === product.img) === index,
    );

    return {
      sections: siteConfig.navLinks.filter(
        (link) => !term || link.label.toLowerCase().includes(term),
      ),
      products: uniqueProducts.filter(
        (product) => !term || product.title.toLowerCase().includes(term),
      ),
    };
  }, [query]);

  const isEmpty = sections.length === 0 && products.length === 0;

  return (
    <div
      className="fixed inset-0 z-[70]"
      role="dialog"
      aria-modal="true"
      aria-label="Site search"
    >
      <div onClick={onClose} className="absolute inset-0 bg-black/70" />

      <div
        ref={panelRef}
        tabIndex={-1}
        className="relative mx-auto mt-[110px] w-full max-w-[620px] px-[15px] outline-none"
      >
        <div className="bg-ink-900 p-[20px] shadow-xl">
          <div className="flex items-center gap-[10px] border-b border-white/15 pb-[10px]">
            <i className="fa-solid fa-magnifying-glass text-[16px] text-muted" />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search games, accessories, sections..."
              aria-label="Search"
              className="w-full bg-transparent font-oswald text-[16px] text-white outline-none placeholder:text-muted"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="text-[18px] text-white transition-colors duration-300 hover:text-brand"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          <div className="mt-[15px] max-h-[55vh] overflow-y-auto">
            {isEmpty ? (
              <p className="py-[20px] text-center font-oswald text-[15px] text-muted">
                No results for “{query.trim()}”.
              </p>
            ) : (
              <>
                {sections.length > 0 && (
                  <div className="pb-[10px]">
                    <p className="pb-[8px] font-barlow text-[13px] uppercase tracking-[2px] text-muted">
                      Sections
                    </p>
                    <ul>
                      {sections.map((link) => (
                        <li key={link.href}>
                          <a
                            href={resolveSectionHref(link.href)}
                            onClick={onClose}
                            className="flex items-center gap-[10px] py-[8px] font-oswald text-[16px] text-white transition-colors hover:text-brand"
                          >
                            <i className="fa-solid fa-hashtag text-[12px] text-muted" />
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {products.length > 0 && (
                  <div>
                    <p className="pb-[8px] font-barlow text-[13px] uppercase tracking-[2px] text-muted">
                      Products
                    </p>
                    <ul>
                      {products.map((product) => (
                        <li key={product.img}>
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product);
                              onClose();
                            }}
                            aria-label={`Add ${product.title} to cart`}
                            className="flex w-full items-center justify-between gap-[10px] py-[8px] text-left font-oswald text-[16px] text-white transition-colors hover:text-brand"
                          >
                            <span className="flex items-center gap-[10px]">
                              <i className="fa-solid fa-gamepad text-[13px] text-muted" />
                              {product.title}
                            </span>
                            <span className="text-[14px] text-brand">
                              ${product.price}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
