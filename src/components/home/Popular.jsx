import React from "react";
import Image from "next/image";

export const Popular = () => {
  return (
    <section id="popular" className="bg-ink-900 pb-[90px] pt-[115px]">
      <div className="mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
        <div className="flex flex-col gap-[30px] lg:flex-row lg:justify-between lg:gap-0">
          <div className="pt-[20px]">
            <Image
              src="/images/violant.png"
              alt="VALORANT game artwork"
              width={651}
              height={564}
              className="w-full lg:w-auto"
            />
          </div>

          <div className="relative w-full lg:w-auto">
            <h2 className="relative mb-[40px] text-center font-barlow text-[26px] font-semibold leading-[34px] tracking-[3px] text-white lg:mb-[80px] lg:text-right lg:text-[38px] lg:leading-[45px] lg:before:absolute lg:before:bottom-[5px] lg:before:right-[125px] lg:before:h-[4px] lg:before:w-[100px] lg:before:bg-brand lg:before:content-['']">
              POPULAR GAMES AROUND THE <br />
              WORLD
            </h2>
            <Image
              src="/images/trend-games3.png"
              alt="Popular games around the world"
              width={651}
              height={400}
              className="w-full lg:w-auto"
            />

            <div>
              <div className="absolute bottom-[25px] right-[50px] flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-white hover:bg-brand">
                <a href="#" aria-label="Next game slide">
                  <i className="fa-solid fa-angle-right text-white" />
                </a>
              </div>
              <div className="absolute bottom-[70px] right-[50px] flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-white hover:bg-brand">
                <a href="#" aria-label="Previous game slide">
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
