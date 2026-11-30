import React from "react";
import Image from "next/image";

const features = [
  "World Bigghest Community & Gaming Server",
  "Friendly Clan & Mates",
  "We Provide Gaming Accesories",
  "Largest Online Gaming Community & Shop",
  "Hancok reaches more than 150 million monthly users",
  "We are leading global media brand for games",
];

const stats = [
  { img: "/images/counter1.png", width: 110, height: 72, label: "Community Earning" },
  { img: "/images/counter1 (1).png", width: 95, height: 72, label: "Total Member" },
  { img: "/images/counter1 (2).png", width: 117, height: 72, label: "Streams Complete" },
  { img: "/images/counter1 (3).png", width: 102, height: 72, label: "Total Sponsers" },
];

export const About = () => {
  return (
    <section id="about" className="bg-ink-950 pb-[80px] pt-[35px]">
      <div className="mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
        <div className="font-oswald">
          <h3 className="relative w-full max-w-[520px] text-[28px] font-semibold leading-[40px] tracking-[0.2em] text-white lg:text-[40px] lg:leading-[56px] lg:after:absolute lg:after:bottom-[10px] lg:after:right-[190px] lg:after:h-[5px] lg:after:w-[120px] lg:after:bg-brand lg:after:content-['']">
            ABOUT THE BIGGEST HANCOK COMMUNITY
          </h3>
        </div>

        <div className="flex flex-col gap-[40px] pb-[50px] pt-[55px] lg:flex-row lg:gap-0">
          <div className="relative w-full pt-[10px] lg:w-[60%] lg:before:absolute lg:before:left-0 lg:before:top-0 lg:before:h-[10px] lg:before:w-[170px] lg:before:bg-brand lg:before:content-[''] lg:after:absolute lg:after:left-[-10px] lg:after:top-0 lg:after:h-[170px] lg:after:w-[10px] lg:after:bg-brand lg:after:content-['']">
            <Image
              src="/images/image 1.png"
              alt="Hancok community"
              width={700}
              height={400}
              className="w-full lg:w-auto"
            />
          </div>

          <div className="w-full font-oswald lg:w-[40%]">
            <h4 className="text-[27px] font-semibold text-white">
              MOST POPULAR GAMING PLATFORM.
            </h4>
            <ul className="pb-[15px] pt-[10px]">
              {features.map((feature) => (
                <li key={feature}>
                  <i className="fa-solid fa-check mr-[6px] text-[15px] text-brand" />
                  <p className="inline-block py-[5px] font-barlow text-[18px] text-white">
                    {feature}
                  </p>
                </li>
              ))}
            </ul>
            <p className="pb-[30px] text-[18px] leading-[27px] text-white">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex illo
              sed odio temporibus magni quia eveniet odit placeat repellat quod
              ipsum modi necessitatibus, dolorum officia!
            </p>
            <a
              href="#"
              className="border-2 border-transparent bg-ink-800 px-[22px] py-[15px] text-[16px] text-white transition duration-300 hover:border-brand hover:bg-transparent"
            >
              View More &nbsp; <i className="fa-solid fa-angles-right" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:flex lg:justify-between lg:gap-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="w-full rounded-bl-[60px] rounded-tr-[60px] bg-ink-800 pb-[35px] pt-[25px] text-center font-oswald text-white hover:shadow-[0px_0px_30px_5px_rgba(255,70,86,0.6)] lg:w-[23%]"
            >
              <Image
                src={stat.img}
                alt={stat.label}
                width={stat.width}
                height={stat.height}
                className="mx-auto"
              />
              <p className="pt-[12px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
