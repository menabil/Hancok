import React from "react";

const items = [
  { img: "/images/gampad.png", name: "Gaming Controller" },
  { img: "/images/keyboard.png", name: "Gaming Keyboard" },
  { img: "/images/monitor.png", name: "Gaming Monitor" },
  { img: "/images/gampad.png", name: "Gaming Controller" },
];

export const Accessories = () => {
  return (
    <section id="accesoriese" className="bg-ink-950 py-[90px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="font-oswald">
          <h3 className="relative mb-[100px] w-[520px] pl-[25px] text-[38px] font-semibold leading-[56px] tracking-[2px] text-white after:absolute after:bottom-[11px] after:right-[150px] after:h-[5px] after:w-[120px] after:bg-brand after:content-['']">
            WE PROVIDE ALL GAMING <br />
            ACCESORIES
          </h3>
        </div>

        <div className="relative flex justify-between">
          <a
            href="#"
            className="absolute left-[-25px] top-1/2 flex h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[20px] text-white hover:bg-brand"
          >
            <i className="fa-solid fa-angle-left" />
          </a>

          {items.map((item, index) => (
            <div
              key={index}
              className="w-[23.5%] bg-ink-800 px-[38px] py-[24px] text-center font-oswald"
            >
              <h4 className="text-[40px] font-medium leading-[60px] text-white">
                $95
              </h4>
              <img
                src={item.img}
                alt={item.name}
                className="mx-auto pb-[45px] pt-[10px] transition-transform duration-300 hover:scale-[1.03]"
              />
              <h5 className="text-[25px] font-semibold leading-[37px] text-white">
                {item.name}
              </h5>
              <p className="pt-[10px] text-[16px] font-semibold leading-[25px] text-brand">
                Add To Cart
              </p>
            </div>
          ))}

          <a
            href="#"
            className="absolute right-[-25px] top-1/2 flex h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[20px] text-white hover:bg-brand"
          >
            <i className="fa-solid fa-angle-right" />
          </a>
        </div>
      </div>
    </section>
  );
};
