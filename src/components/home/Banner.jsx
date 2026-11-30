import React from "react";

const socials = [
  { icon: "fa-facebook-f", href: "#" },
  { icon: "fa-linkedin-in", href: "#" },
  { icon: "fa-twitter", href: "#" },
  { icon: "fa-instagram", href: "#" },
];

export const Banner = () => {
  return (
    <section
      id="banner"
      className="bg-[url('/images/banner%202.png')] bg-cover bg-center bg-no-repeat pb-[100px] pt-[340px]"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="font-oswald text-white">
          <h3 className="text-[27px] font-normal uppercase leading-[40px] tracking-[0.2em]">
            LIFE TIME
          </h3>
          <h1 className="relative inline-block text-[60px] font-semibold uppercase leading-[90px] after:absolute after:bottom-[18px] after:right-[-125px] after:h-[5px] after:w-[100px] after:bg-white after:content-['']">
            GAMING EXPERIENCE
          </h1>
          <p className="w-[525px] pb-[50px] pt-[10px] text-[16px] leading-[25px]">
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

        <div className="mt-[300px] flex gap-[10px]">
          {socials.map((s) => (
            <a
              key={s.icon}
              href={s.href}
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
