import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import { fadeUp } from "../utils/animation";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

const menuItems: MenuItem[] = [
  {
    name: "Creamy White",
    description:
      "Smooth espresso blended with steamed milk for a rich, creamy finish.",
    price: "$5.50",
    category: "MILK COFFEE",
    image: "/coffee-image2.jpg",
  },
  {
    name: "Dark Hot",
    description:
      "Bold espresso with deep chocolate notes, crafted for a stronger cup.",
    price: "$4.50",
    category: "SIGNATURE",
    image: "/coffee-image2.jpg",
  },
  {
    name: "All Natural",
    description:
      "Pure, carefully brewed coffee that lets the character of the beans shine.",
    price: "$4.00",
    category: "CLASSIC",
    image: "/coffee-image2.jpg",
  },
];

const Menu: React.FC = () => {
  const menuRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (menuRef.current) {
        fadeUp(menuRef.current);
      }
    },
    { scope: menuRef }
  );

  return (
    <section
      id="menu"
      className="px-5 py-16 md:px-10 md:py-20 lg:px-20 lg:py-28"
    >
      <div
        ref={menuRef}
        className="overflow-hidden rounded-3xl border border-primary/10 bg-secondary/60 p-6 shadow-xl md:p-10 lg:p-14"
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-primary/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary/50">
              Our selection
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl lg:text-5xl">
              What fuels the bold.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-primary/60 md:text-base">
              Carefully crafted coffee, made with quality ingredients and
              served exactly how you like it.
            </p>
          </div>

          <div className="text-left md:text-right">
            <p className="text-sm text-primary/50">
              Freshly brewed
            </p>
            <p className="text-sm font-semibold text-primary">
              Every single day.
            </p>
          </div>
        </div>

        {/* Menu items */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {menuItems.map((item) => (
            <article
              key={item.name}
              className="group relative overflow-hidden rounded-2xl border border-primary/10 bg-background/30 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover brightness-[0.6] transition duration-700 group-hover:scale-105 group-hover:brightness-[0.75]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Category */}
                <div className="absolute left-4 top-4">
                  <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-white backdrop-blur-md">
                    {item.category}
                  </span>
                </div>

                {/* Icon */}
                <div className="absolute bottom-4 left-5 flex h-14 w-14 items-center justify-center rounded-full border-4 border-background bg-background p-1.5 shadow-lg">
                  <img
                    src="/icon.png"
                    alt=""
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-5 pt-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold text-primary">
                    {item.name}
                  </h3>

                  <span className="whitespace-nowrap text-lg font-bold text-primary">
                    {item.price}
                  </span>
                </div>

                <p className="mt-3 min-h-[48px] text-sm leading-6 text-primary/60">
                  {item.description}
                </p>

                {/* Bottom */}
                <div className="mt-5 flex items-center justify-between border-t border-primary/10 pt-4">
                  <span className="text-xs text-primary/40">
                    Freshly prepared
                  </span>

                  <span className="text-xs font-medium text-primary transition-transform duration-300 group-hover:translate-x-1">
                    View →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-primary/10 bg-background/20 p-5 sm:flex-row">
          <div>
            <p className="font-medium text-primary">
              Looking for something different?
            </p>
            <p className="mt-1 text-sm text-primary/50">
              Ask our baristas about today's specials.
            </p>
          </div>

          <button className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/80 hover:shadow-lg">
            Explore Specials
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;