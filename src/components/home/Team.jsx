import React from "react";

const teams = [
  { img: "/images/team-1 1.png", name: "Paladins" },
  { img: "/images/team-2 1.png", name: "CS:GO" },
  { img: "/images/team-3 1.png", name: "DOTA 2" },
  { img: "/images/team-4 1.png", name: "VALORANT" },
];

const socials = ["fa-facebook-f", "fa-linkedin-in", "fa-twitter"];

export const Team = () => {
  return (
    <section id="team" className="bg-ink-900 py-[100px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="text-right">
          <h3 className="relative mb-[50px] text-right font-barlow text-[38px] font-semibold leading-[45px] tracking-[2px] text-white before:absolute before:bottom-[8px] before:right-[95px] before:h-[4px] before:w-[100px] before:bg-brand before:content-['']">
            MEET OUR PROFESSIONAL ELITE <br />
            TEAM
          </h3>
        </div>

        {[teams.slice(0, 2), teams.slice(2, 4)].map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-between pt-[20px]">
            {row.map((team) => (
              <div key={team.name} className="group relative w-[49%]">
                <img src={team.img} alt={team.name} className="block w-full" />

                <div className="absolute bottom-0 w-full bg-[rgba(37,36,36,0.3)] p-[30px] transition duration-500 group-hover:invisible group-hover:opacity-0">
                  <h4 className="font-barlow text-[30px] font-semibold text-white">
                    {team.name}
                  </h4>
                </div>

                <div className="invisible absolute bottom-0 left-0 w-full bg-[rgba(37,36,36,0.4)] pb-[30px] pl-[30px] pr-[60px] pt-[40px] opacity-0 transition duration-500 group-hover:visible group-hover:opacity-100">
                  <h3 className="pb-[10px] font-barlow text-[30px] font-semibold text-white">
                    {team.name}
                  </h3>
                  <p className="w-[300px] pb-[20px] font-oswald text-[16px] leading-[25px] text-white">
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
                      {socials.map((icon) => (
                        <a
                          key={icon}
                          href="#"
                          className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border-2 border-brand bg-brand text-[20px] text-white hover:bg-transparent"
                        >
                          <i className={`fa-brands ${icon}`} />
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
