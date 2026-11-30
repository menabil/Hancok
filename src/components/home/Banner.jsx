import React from "react";
import Image from "next/image";

const socials = [
  { icon: "fa-facebook-f", name: "Facebook", href: "#" },
  { icon: "fa-linkedin-in", name: "LinkedIn", href: "#" },
  { icon: "fa-twitter", name: "Twitter", href: "#" },
  { icon: "fa-instagram", name: "Instagram", href: "#" },
];

export const Banner = () => {
  return (
    <section
      id="banner"
      className="relative bg-ink-950 pb-[60px] pt-[180px] md:pt-[240px] lg:pb-[100px] lg:pt-[340px]"
    >
      <Image
        src="/images/banner.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
        <div className="font-oswald text-white">
          <p className="text-[20px] font-normal uppercase leading-[30px] tracking-[0.2em] lg:text-[27px] lg:leading-[40px]">
            LIFE TIME
          </p>
          <h1 className="relative inline-block text-[34px] font-semibold uppercase leading-[46px] sm:text-[44px] sm:leading-[62px] lg:text-[60px] lg:leading-[90px] lg:after:absolute lg:after:bottom-[18px] lg:after:right-[-125px] lg:after:h-[5px] lg:after:w-[100px] lg:after:bg-white lg:after:content-['']">
            GAMING EXPERIENCE
          </h1>
          <p className="w-full max-w-[525px] pb-[35px] pt-[10px] text-[16px] leading-[25px] lg:pb-[50px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae
            alias voluptas optio. Veritatis recusandae pariatur qui dignissimos
            dolore similique ad adipisci eum. Quos aliquid fugiat magni illum
            eius?
          </p>
          <a
            href="#"
            className="border-2 border-white bg-white px-[20px] py-[15px] text-[16px] text-[#121212] transition duration-300 hover:border-brand hover:bg-transparent hover:text-brand"
          >
            View More &nbsp; <i className="fa-solid fa-angles-right" />
          </a>
        </div>

        <div className="mt-[120px] flex gap-[10px] md:mt-[200px] lg:mt-[300px]">
          {socials.map((s) => (
            <a
              key={s.icon}
              href={s.href}
              aria-label={`Hancok on ${s.name}`}
              className="px-[5px] text-[20px] text-black transition duration-300 hover:text-brand"
            >
              <i
                className={`fa-brands ${s.icon} flex h-[35px] w-[35px] items-center justify-center rounded-full bg-white`}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
