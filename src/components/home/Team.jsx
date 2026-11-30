import React from "react";
import Image from "next/image";

const teams = [
  { img: "/images/team-1.png", width: 650, height: 429, name: "Paladins" },
  { img: "/images/team-2.png", width: 650, height: 429, name: "CS:GO" },
  { img: "/images/team-3.png", width: 650, height: 429, name: "DOTA 2" },
  { img: "/images/team-4.png", width: 650, height: 429, name: "VALORANT" },
];

const socials = [
  { icon: "fa-facebook-f", name: "Facebook" },
  { icon: "fa-linkedin-in", name: "LinkedIn" },
  { icon: "fa-twitter", name: "Twitter" },
];

export const Team = () => {
  return (
    <section id="team" className="bg-ink-900 py-[100px]">
      <div className="mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
        <div className="text-center lg:text-right">
          <h2 className="relative mb-[50px] text-center font-barlow text-[26px] font-semibold leading-[34px] tracking-[2px] text-white lg:text-right lg:text-[38px] lg:leading-[45px] lg:before:absolute lg:before:bottom-[8px] lg:before:right-[95px] lg:before:h-[4px] lg:before:w-[100px] lg:before:bg-brand lg:before:content-['']">
            MEET OUR PROFESSIONAL ELITE <br />
            TEAM
          </h2>
        </div>

        {[teams.slice(0, 2), teams.slice(2, 4)].map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex flex-col gap-[20px] pt-[20px] lg:flex-row lg:justify-between lg:gap-0"
          >
            {row.map((team) => (
              <div key={team.name} className="group relative w-full lg:w-[49%]">
                <Image
                  src={team.img}
                  alt={team.name}
                  width={team.width}
                  height={team.height}
                  className="block w-full"
                />

                <div className="absolute bottom-0 w-full bg-[rgba(37,36,36,0.3)] p-[30px] transition duration-500 group-hover:invisible group-hover:opacity-0">
                  <h3 className="font-barlow text-[30px] font-semibold text-white">
                    {team.name}
                  </h3>
                </div>

                <div className="invisible absolute bottom-0 left-0 w-full bg-[rgba(37,36,36,0.4)] pb-[30px] pl-[30px] pr-[60px] pt-[40px] opacity-0 transition duration-500 group-hover:visible group-hover:opacity-100">
                  <h3 className="pb-[10px] font-barlow text-[30px] font-semibold text-white">
                    {team.name}
                  </h3>
                  <p className="w-full pb-[20px] font-oswald text-[16px] leading-[25px] text-white lg:w-[300px]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
                    elit tellus, luctus nec ullamcorper
                  </p>
                  <div className="flex items-center justify-between">
                    <a
                      href="#"
                      className="border-2 border-brand bg-brand px-[17px] py-[8px] font-oswald text-[16px] text-white hover:bg-transparent"
                    >
                      Know more
                    </a>
                    <div className="flex gap-[6px]">
                      {socials.map((s) => (
                        <a
                          key={s.icon}
                          href="#"
                          aria-label={`Hancok on ${s.name}`}
                          className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border-2 border-brand bg-brand text-[20px] text-white hover:bg-transparent"
                        >
                          <i className={`fa-brands ${s.icon}`} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
