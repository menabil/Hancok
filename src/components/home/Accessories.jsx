"use client";

import React from "react";
import Image from "next/image";
import { useCart } from "@/components/common/CartProvider";
import { accessoryProducts as items } from "@/constants/catalog";

export const Accessories = () => {
  const { addToCart } = useCart();

  return (
    <section id="accesoriese" className="bg-ink-950 py-[90px]">
      <div className="mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
        <div className="font-oswald">
          <h2 className="relative mb-[60px] w-full max-w-[520px] text-[26px] font-semibold leading-[40px] tracking-[2px] text-white lg:mb-[100px] lg:pl-[25px] lg:text-[38px] lg:leading-[56px] lg:after:absolute lg:after:bottom-[11px] lg:after:right-[150px] lg:after:h-[5px] lg:after:w-[120px] lg:after:bg-brand lg:after:content-['']">
            WE PROVIDE ALL GAMING <br />
            ACCESORIES
          </h2>
        </div>

        <div className="relative flex flex-col gap-[20px] lg:flex-row lg:justify-between lg:gap-0">
          <a
            href="#"
            aria-label="Previous products"
            className="absolute left-[-25px] top-1/2 hidden h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[20px] text-white hover:bg-brand lg:flex"
          >
            <i className="fa-solid fa-angle-left" />
          </a>

          {items.map((item, index) => (
            <div
              key={index}
              className="w-full bg-ink-800 px-[38px] py-[24px] text-center font-oswald lg:w-[23.5%]"
            >
              <p className="text-[40px] font-medium leading-[60px] text-white">
                ${item.price}
              </p>
              <Image
                src={item.img}
                alt={item.title}
                width={item.width}
                height={item.height}
                className="mx-auto pb-[45px] pt-[10px] transition-transform duration-300 hover:scale-[1.03]"
              />
              <h3 className="text-[25px] font-semibold leading-[37px] text-white">
                {item.title}
              </h3>
              <button
                type="button"
                onClick={() =>
                  addToCart({
                    img: item.img,
                    title: item.title,
                    price: item.price,
                  })
                }
                aria-label={`Add ${item.title} to cart`}
                className="pt-[10px] text-[16px] font-semibold leading-[25px] text-brand transition-colors hover:text-white"
              >
                Add To Cart
              </button>
            </div>
          ))}

          <a
            href="#"
            aria-label="Next products"
            className="absolute right-[-25px] top-1/2 hidden h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[20px] text-white hover:bg-brand lg:flex"
          >
            <i className="fa-solid fa-angle-right" />
          </a>
        </div>
      </div>
    </section>
  );
};
