"use client";

import React from "react";
import Image from "next/image";
import { useCart } from "@/components/common/CartProvider";

const products = [
  {
    img: "/images/sale1.png",
    width: 315,
    height: 430,
    title: "Horizon Zero Dawn™ Complet...",
    studio: "Guerrilla Games",
    price: 7.99,
  },
  {
    img: "/images/sale3.png",
    width: 315,
    height: 430,
    title: "Disciples: Liberation",
    studio: "Frima Studio",
    price: 7.99,
  },
  {
    img: "/images/sale4.png",
    width: 315,
    height: 430,
    title: "Horizon Zero Dawn™ Complet...",
    studio: "Guerrilla Games",
    price: 7.99,
  },
  {
    img: "/images/sale5.png",
    width: 315,
    height: 430,
    title: "Industries of Titan",
    studio: "Brace Yourself Games",
    price: 7.99,
  },
];

export const Sale = () => {
  const { addToCart } = useCart();

  return (
    <section id="sale" className="bg-ink-900 py-[90px]">
      <div className="mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
        <div className="text-center lg:text-right">
          <h2 className="relative mb-[50px] text-center font-barlow text-[26px] font-semibold leading-[34px] tracking-[3px] text-white lg:text-right lg:text-[38px] lg:leading-[45px] lg:before:absolute lg:before:bottom-[8px] lg:before:right-[95px] lg:before:h-[4px] lg:before:w-[100px] lg:before:bg-brand lg:before:content-['']">
            TOP GAMES ON BLACK FRIDAY <br />
            SALE
          </h2>
        </div>

        <div className="mb-[70px] grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:flex lg:justify-between lg:gap-0">
          {products.map((product) => (
            <div key={product.img} className="group">
              <div className="relative transition-transform duration-300 group-hover:scale-[1.03]">
                <Image
                  src={product.img}
                  alt={product.title}
                  width={product.width}
                  height={product.height}
                  className="w-full lg:w-auto"
                />
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  aria-label={`Add ${product.title} to cart`}
                  className="invisible absolute right-[10px] top-[15px] rounded-full border-2 border-white bg-ink-800 p-[4px] text-white opacity-0 transition group-hover:visible group-hover:opacity-100"
                >
                  <i className="fa-solid fa-plus" />
                </button>
              </div>
              <h3 className="mt-[20px] font-barlow text-[22px] font-semibold text-white">
                {product.title}
              </h3>
              <p className="py-[20px] font-oswald text-[16px] tracking-[1px] text-muted">
                {product.studio}
              </p>
              <div className="flex w-[150px] justify-between font-oswald">
                <div className="bg-brand px-[5px] py-[4px] text-[14px] text-white">
                  -40%
                </div>
                <div className="text-[16px] text-muted">
                  <del>$19.99</del>
                </div>
                <div className="text-[16px] text-white">$7.99</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-[30px]">
          <p className="font-barlow text-[20px] font-medium text-white">
            Hancok Games Catalog
          </p>
        </div>

        <div className="bg-ink-800">
          <div className="flex flex-col gap-[30px] px-[25px] py-[35px] lg:flex-row lg:justify-between lg:gap-0 lg:py-[45px] lg:pl-[45px] lg:pr-[110px]">
            <div className="font-oswald">
              <h3 className="text-[16px] font-medium tracking-[2px] text-brand">
                Choose Your Favourite Game
              </h3>
              <h3 className="w-full max-w-[580px] py-[15px] font-barlow text-[28px] font-semibold uppercase leading-[36px] text-white lg:text-[38px] lg:leading-[47px]">
                Explore hancok catalog for your next favorite game!
              </h3>
              <p className="pb-[25px] text-[16px] font-medium leading-[25px] text-muted">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Delectus culpa ratione enim maiores nisi cupiditate non nesciunt
                officia labore aut? Et, vero!
              </p>
              <div>
                <p className="inline-block bg-ink-950 px-[30px] py-[20px] text-[16px] text-white transition duration-300 hover:text-brand">
                  Browse All
                </p>
              </div>
            </div>
            <div>
              <Image
                src="/images/slide-img.png"
                alt="Hancok catalog"
                width={426}
                height={370}
                className="w-full transition-transform duration-300 hover:scale-[1.03] lg:w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
