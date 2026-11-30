import React from "react";
import Link from "next/link";
import { siteConfig } from "@/constants/site";

export const Header = () => {
  return (
    <header id="head" className="fixed left-0 top-0 z-50 w-full py-[25px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex items-center">
          <div className="w-[13%]">
            <Link href="/">
              <img src="/images/logo.png" alt="Hancok" />
            </Link>
          </div>

          <nav className="w-[57%]">
            <ul className="flex">
              {siteConfig.navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="px-[15px] text-[16px] font-normal text-[#ddd] transition-colors duration-300 hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="w-[30%] text-right">
            <Link
              href="#"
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
              className="px-[10px] text-[16px] text-white transition-colors duration-300 hover:text-brand"
            >
              <i className="fa-solid fa-magnifying-glass" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
