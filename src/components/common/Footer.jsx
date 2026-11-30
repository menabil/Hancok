"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const socials = [
  { icon: "fa-facebook-f", name: "Facebook", href: "#" },
  { icon: "fa-linkedin-in", name: "LinkedIn", href: "#" },
  { icon: "fa-twitter", name: "Twitter", href: "#" },
];

const linkColumn = [
  {
    title: "LINKS",
    items: [
      { label: "Home", href: "/" },
      { label: "About", href: "#about" },
      { label: "Tournament", href: "#live" },
      { label: "Contact", href: "#footer" },
    ],
  },
  {
    title: "TEAMS",
    items: [
      { label: "PALADINS", href: "#team" },
      { label: "CS:GO", href: "#team" },
      { label: "DOTA 2", href: "#team" },
      { label: "VALORANT", href: "#team" },
    ],
  },
];

const gallery = [
  "/images/fglary.png",
  "/images/fglary2.png",
  "/images/fglary3.png",
  "/images/fglary4.png",
  "/images/fglary5.png",
  "/images/fglary6.png",
];

const STORAGE_KEY = "hancok:subscribers";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubscribe = (event) => {
    event.preventDefault();
    const value = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      return;
    }

    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!stored.includes(value)) stored.push(value);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // localStorage may be unavailable (e.g. private browsing)
    }

    setStatus("success");
    setEmail("");
  };

  return (
    <>
      <footer
        id="footer"
        className="relative bg-ink-900 pb-[50px] pt-[30px] lg:pb-[70px] lg:pt-[115px]"
      >
        <div className="mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
          {/* subscribe bar */}
          <div className="relative z-10 mb-[40px] flex flex-col items-center justify-between gap-[20px] bg-brand px-[20px] py-[25px] lg:absolute lg:left-1/2 lg:top-[-85px] lg:mb-0 lg:w-[calc(100%_-_30px)] lg:max-w-[1320px] lg:-translate-x-1/2 lg:flex-row lg:gap-0 lg:px-[30px] lg:py-[35px]">
            <h3 className="w-full font-barlow text-[26px] font-semibold uppercase leading-[34px] text-white lg:w-[725px] lg:text-[40px] lg:leading-[48px]">
              subscribe us to get latest news in your inbox from hancok
              community
            </h3>
            <form
              className="relative w-full lg:w-[30%]"
              onSubmit={handleSubscribe}
              noValidate
            >
              <label htmlFor="subscribe-email" className="sr-only">
                Email address
              </label>
              <input
                id="subscribe-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status) setStatus(null);
                }}
                placeholder="your Email"
                aria-invalid={status === "error"}
                className="w-[90%] rounded-[30px] px-[20px] py-[10px] font-barlow text-[16px] font-medium uppercase text-muted outline-none"
              />
              <button
                type="submit"
                className="absolute right-0 rounded-[30px] bg-ink-900 px-[28px] py-[10px] transition hover:scale-110"
              >
                <span className="font-barlow text-[16px] font-medium uppercase text-white">
                  SUBSCRIBE
                </span>
              </button>
              {status && (
                <p
                  role="status"
                  className="absolute left-[20px] top-full mt-[8px] font-barlow text-[14px] text-white"
                >
                  {status === "success"
                    ? "Thanks! You've been subscribed."
                    : "Please enter a valid email address."}
                </p>
              )}
            </form>
          </div>

          {/* footer items */}
          <div className="flex flex-col gap-[40px] lg:flex-row lg:justify-between lg:gap-0">
            <div className="w-full lg:w-[40%]">
              <Image
                src="/images/logo.png"
                alt="Hancok"
                width={125}
                height={42}
              />
              <p className="w-full max-w-[420px] pb-[60px] pt-[30px] font-oswald text-[16px] leading-[24px] text-muted">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam
                vero officiis rem consectetur sunt cupiditate eius obcaecati,
                culpa, aspernatur aperiam id.
              </p>
              <div className="flex gap-[6px]">
                {socials.map((s) => (
                  <a
                    key={s.icon}
                    href={s.href}
                    aria-label={`Hancok on ${s.name}`}
                    className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#212529] text-[20px] text-white hover:bg-brand"
                  >
                    <i className={`fa-brands ${s.icon}`} />
                  </a>
                ))}
              </div>
            </div>

            {linkColumn.map((col) => (
              <div key={col.title} className="w-full lg:w-[15%]">
                <h3 className="pb-[30px] font-barlow text-[25px] font-semibold tracking-[2px] text-white">
                  {col.title}
                </h3>
                {col.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block pb-[30px] font-oswald text-[16px] text-muted hover:text-brand"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}

            <div className="w-full lg:w-[25%]">
              <h3 className="pb-[30px] font-barlow text-[25px] font-semibold tracking-[2px] text-white">
                GALLERY
              </h3>
              <div className="flex justify-between">
                {gallery.slice(0, 3).map((src) => (
                  <div key={src} className="w-[32%]">
                    <Image
                      src={src}
                      alt="Hancok gaming community gallery"
                      width={102}
                      height={102}
                      className="block w-full transition-transform duration-300 hover:scale-[1.13]"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-[8px] flex justify-between">
                {gallery.slice(3, 6).map((src) => (
                  <div key={src} className="w-[32%]">
                    <Image
                      src={src}
                      alt="Hancok gaming community gallery"
                      width={102}
                      height={102}
                      className="block w-full transition-transform duration-300 hover:scale-[1.13]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>

      <section id="copy" className="bg-ink-900 pt-[25px]">
        <div className="mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
          <div className="border-t-2 border-muted py-[25px] text-center font-barlow text-[20px] text-white">
            <p className="inline-block">© 2025 All rights reserved by</p>
            &nbsp;
            <a href="#" className="text-brand hover:scale-120">
              Nabil.
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
