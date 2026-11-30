"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/constants/site";
import { useCart } from "@/components/common/CartProvider";

const sectionIds = [
  "banner",
  "about",
  "live",
  "sale",
  "team",
  "qna",
  "footer",
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("/");
  const { count, openCart } = useCart();

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(
              entry.target.id === "banner" ? "/" : `#${entry.target.id}`,
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const linkClass = (href) =>
    `px-[15px] text-[16px] font-normal transition-colors duration-300 hover:text-brand ${
      active === href ? "text-brand" : "text-[#ddd]"
    }`;

  return (
    <header
      id="head"
      className="fixed left-0 top-0 z-50 w-full py-[15px] lg:py-[25px]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
        <div className="flex items-center justify-between lg:justify-start">
          <div className="w-[130px] lg:w-[13%]">
            <Link href="/" onClick={closeMenu}>
              <Image
                src="/images/logo.png"
                alt="Hancok"
                width={125}
                height={42}
                priority
                className="w-full"
              />
            </Link>
          </div>

          <nav className="hidden lg:block lg:w-[57%]">
            <ul className="flex">
              {siteConfig.navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={linkClass(item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden text-right lg:block lg:w-[30%]">
            <Link
              href="#"
              aria-label="Select language"
              className="px-[10px] text-[16px] text-white transition-colors duration-300 hover:text-brand"
            >
              <i className="fa-solid fa-globe" />
            </Link>
            <Link
              href="#"
              className="px-[10px] text-[16px] text-white transition-colors duration-300 hover:text-brand"
            >
              <i className="fa-solid fa-right-from-bracket" /> Sign In
            </Link>
            <Link
              href="#"
              aria-label="Search"
              className="px-[10px] text-[16px] text-white transition-colors duration-300 hover:text-brand"
            >
              <i className="fa-solid fa-magnifying-glass" />
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
              className="relative px-[10px] text-[16px] text-white transition-colors duration-300 hover:text-brand"
            >
              <i className="fa-solid fa-cart-shopping" />
              <span className="absolute right-0 top-[-6px] min-w-[16px] rounded-full bg-brand px-[4px] text-center font-oswald text-[11px] leading-[16px] text-white">
                {count}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="text-[22px] text-white lg:hidden"
          >
            <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"} />
          </button>
        </div>

        <nav
          className={`${
            open ? "block" : "hidden"
          } mt-[15px] bg-ink-900/95 lg:hidden`}
        >
          <ul>
            {siteConfig.navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className={`block border-b border-white/10 px-[15px] py-[12px] text-[16px] transition-colors duration-300 hover:text-brand ${
                    active === item.href ? "text-brand" : "text-[#ddd]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-[20px] px-[15px] py-[15px]">
            <Link
              href="#"
              onClick={closeMenu}
              aria-label="Select language"
              className="text-[16px] text-white hover:text-brand"
            >
              <i className="fa-solid fa-globe" />
            </Link>
            <Link
              href="#"
              onClick={closeMenu}
              className="text-[16px] text-white hover:text-brand"
            >
              <i className="fa-solid fa-right-from-bracket" /> Sign In
            </Link>
            <Link
              href="#"
              onClick={closeMenu}
              aria-label="Search"
              className="text-[16px] text-white hover:text-brand"
            >
              <i className="fa-solid fa-magnifying-glass" />
            </Link>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                openCart();
              }}
              aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
              className="relative text-[16px] text-white hover:text-brand"
            >
              <i className="fa-solid fa-cart-shopping" />
              <span className="absolute right-[-10px] top-[-6px] min-w-[16px] rounded-full bg-brand px-[4px] text-center font-oswald text-[11px] leading-[16px] text-white">
                {count}
              </span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
