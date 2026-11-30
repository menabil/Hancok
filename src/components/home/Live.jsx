import React from "react";

const streams = [
  "/images/tournament-item1.png",
  "/images/tour-content2.png",
  "/images/tournament-item3.png",
];

const matches = [
  {
    left: { img: "/images/contest1 1.png", name: "TEAM DELTA" },
    score: "9:12",
    right: { img: "/images/contest2 1.png", name: "TEAM DELTA" },
  },
  {
    left: { img: "/images/contest3 1.png", name: "TEAM DEVILS" },
    score: "17:8",
    right: { img: "/images/contest4 1.png", name: "TEAM NINJA" },
  },
];

export const Live = () => {
  return (
    <section id="live" className="bg-ink-950 py-[90px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="font-oswald">
          <h3 className="relative mb-[70px] w-[520px] text-[38px] font-semibold leading-[56px] tracking-[3px] text-white after:absolute after:bottom-[11px] after:right-[240px] after:h-[5px] after:w-[120px] after:bg-brand after:content-['']">
            LIVE STREAMIN VIDEO BY HANCOK
          </h3>
        </div>

        <div className="flex justify-between pb-[60px]">
          {streams.map((src) => (
            <div key={src}>
              <img
                src={src}
                alt="live stream"
                className="transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        <div className="mb-[50px] text-center">
          <p className="font-barlow text-[25px] font-medium tracking-[4px] text-white">
            PREVIOUS MATCHES
          </p>
        </div>

        {matches.map((match, index) => (
          <div
            key={match.score}
            className={`flex items-center justify-between px-[115px] ${
              index > 0 ? "mt-[60px]" : ""
            }`}
          >
            <div className="flex w-[35%] items-center justify-between bg-ink-800 py-[10px] pl-[3px] pr-[62px] [clip-path:polygon(0_0,100%_0,100%_0%,90%_100%,0_100%)]">
              <img src={match.left.img} alt={match.left.name} />
              <p className="font-barlow text-[32px] font-medium text-white">
                {match.left.name}
              </p>
            </div>

            <div className="font-oswald text-[40px] font-medium tracking-[7px] text-white">
              <p>{match.score}</p>
            </div>

            <div className="flex w-[35%] items-center justify-between bg-ink-800 py-[10px] pl-[62px] pr-[3px] [clip-path:polygon(0%_0%,0%_0%,100%_0%,100%_100%,10%_100%)]">
              <p className="font-barlow text-[32px] font-medium text-white">
                {match.right.name}
              </p>
              <img src={match.right.img} alt={match.right.name} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
