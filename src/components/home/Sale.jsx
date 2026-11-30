import React from "react";

const products = [
  {
    img: "/images/sale1 1.png",
    title: "Horizon Zero Dawn™ Complet...",
    studio: "Guerrilla Games",
  },
  {
    img: "/images/sale3 1.png",
    title: "Disciples: Liberation",
    studio: "Frima Studio",
  },
  {
    img: "/images/sale4 1.png",
    title: "Horizon Zero Dawn™ Complet...",
    studio: "Guerrilla Games",
  },
  {
    img: "/images/sale5 1.png",
    title: "Industries of Titan",
    studio: "Brace Yourself Games",
  },
];

export const Sale = () => {
  return (
    <section id="sale" className="bg-ink-900 py-[90px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="text-right">
          <h3 className="relative mb-[50px] text-right font-barlow text-[38px] font-semibold leading-[45px] tracking-[3px] text-white before:absolute before:bottom-[8px] before:right-[95px] before:h-[4px] before:w-[100px] before:bg-brand before:content-['']">
            TOP GAMES ON BLACK FRIDAY <br />
            SALE
          </h3>
        </div>

        <div className="mb-[70px] flex justify-between">
          {products.map((product) => (
            <div key={product.img} className="group">
              <div className="relative transition-transform duration-300 group-hover:scale-[1.03]">
                <img src={product.img} alt={product.title} />
                <a
                  href="#"
                  className="invisible absolute right-[10px] top-[15px] rounded-full border-2 border-white bg-ink-800 p-[4px] text-white opacity-0 transition group-hover:visible group-hover:opacity-100"
                >
                  <i className="fa-solid fa-plus" />
                </a>
              </div>
              <h6 className="mt-[20px] font-barlow text-[22px] font-semibold text-white">
                {product.title}
              </h6>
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
          <div className="flex justify-between pb-[45px] pl-[45px] pr-[110px] pt-[45px]">
            <div className="font-oswald">
              <h4 className="text-[16px] font-medium tracking-[2px] text-brand">
                Choose Your Favourite Game
              </h4>
              <h3 className="w-[580px] py-[15px] font-barlow text-[38px] font-semibold uppercase leading-[47px] text-white">
                Explore hancok catalog for your next favorite game!
              </h3>
              <p className="pb-[25px] text-[16px] font-medium leading-[25px] text-muted">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Delectus culpa ratione enim maiores nisi cupiditate non nesciunt
                officia labore aut? Et, vero!
              </p>
              <div>
                <h5 className="inline-block bg-ink-950 px-[30px] py-[20px] text-[16px] text-white transition duration-300 hover:text-brand">
                  Browse All
                </h5>
              </div>
            </div>
            <div>
              <img
                src="/images/slide-img.png"
                alt="Hancok catalog"
                className="transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
