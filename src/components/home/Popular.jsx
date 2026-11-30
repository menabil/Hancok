import React from "react";

export const Popular = () => {
  return (
    <section id="popular" className="bg-ink-900 pb-[90px] pt-[115px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex justify-between">
          <div className="pt-[20px]">
            <img src="/images/violant.png" alt="violant" />
          </div>

          <div className="relative">
            <h3 className="relative mb-[80px] text-right font-barlow text-[38px] font-semibold leading-[45px] tracking-[3px] text-white before:absolute before:bottom-[5px] before:right-[125px] before:h-[4px] before:w-[100px] before:bg-brand before:content-['']">
              POPULAR GAMES AROUND THE <br />
              WORLD
            </h3>
            <img src="/images/trend-games3 1.png" alt="trend games" />

            <div>
              <div className="absolute bottom-[25px] right-[50px] flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-white hover:bg-brand">
                <a href="#">
                  <i className="fa-solid fa-angle-right text-white" />
                </a>
              </div>
              <div className="absolute bottom-[70px] right-[50px] flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-white hover:bg-brand">
                <a href="#">
                  <i className="fa-solid fa-angle-left text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
