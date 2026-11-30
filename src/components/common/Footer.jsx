import React from "react";
import Link from "next/link";

const socials = [
  { icon: "fa-facebook-f", href: "#" },
  { icon: "fa-linkedin-in", href: "#" },
  { icon: "fa-twitter", href: "#" },
];

const linkColumn = [
  { title: "LINKS", items: ["Home", "About", "Tournament", "Contact"] },
  { title: "TEAMS", items: ["PALADINS", "CS:GO", "DOTA 2", "VALORANT"] },
];

const gallery = [
  "/images/fglary.png",
  "/images/fglary2.png",
  "/images/fglary3.png",
  "/images/fglary4.png",
  "/images/fglary5.png",
  "/images/fglary6.png",
];

export const Footer = () => {
  return (
    <>
      <footer id="footer" className="relative bg-ink-900 pb-[70px] pt-[115px]">
        <div className="mx-auto max-w-[1320px]">
          {/* subscribe bar */}
          <div className="absolute left-1/2 top-[-85px] flex w-[1320px] -translate-x-1/2 items-center justify-between bg-brand px-[30px] py-[35px]">
            <h3 className="w-[725px] font-barlow text-[40px] font-semibold uppercase leading-[48px] text-white">
              subscribe us to get latest news in your inbox from hancok
              community
            </h3>
            <form className="relative w-[30%]">
              <input
                type="email"
                placeholder="your Email"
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
            </form>
          </div>

          {/* footer items */}
          <div className="flex justify-between">
            <div className="w-[40%]">
              <img src="/images/logo.png" alt="Hancok" />
              <p className="w-[420px] pb-[60px] pt-[30px] font-oswald text-[16px] leading-[24px] text-muted">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam
                vero officiis rem consectetur sunt cupiditate eius obcaecati,
                culpa, aspernatur aperiam id.
              </p>
              <div className="flex gap-[6px]">
                {socials.map((s) => (
                  <a
                    key={s.icon}
                    href={s.href}
                    className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#212529] text-[20px] text-white hover:bg-brand"
                  >
                    <i className={`fa-brands ${s.icon}`} />
                  </a>
                ))}
              </div>
            </div>

            {linkColumn.map((col) => (
              <div key={col.title} className="w-[15%]">
                <h3 className="pb-[30px] font-barlow text-[25px] font-semibold tracking-[2px] text-white">
                  {col.title}
                </h3>
                {col.items.map((item) => (
                  <Link
                    key={item}
                    href="#"
                    className="block pb-[30px] font-oswald text-[16px] text-muted hover:text-brand"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            ))}

            <div className="w-[25%]">
              <h3 className="pb-[30px] font-barlow text-[25px] font-semibold tracking-[2px] text-white">
                GALLERY
              </h3>
              <div className="flex justify-between">
                {gallery.slice(0, 3).map((src) => (
                  <div key={src} className="w-[32%]">
                    <img
                      src={src}
                      alt="gallery"
                      className="block w-full transition-transform duration-300 hover:scale-[1.13]"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-[8px] flex justify-between">
                {gallery.slice(3, 6).map((src) => (
                  <div key={src} className="w-[32%]">
                    <img
                      src={src}
                      alt="gallery"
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
        <div className="mx-auto max-w-[1320px]">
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
