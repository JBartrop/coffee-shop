import React, { useRef } from "react";
import {
  ArrowDown,
  ArrowRight,
  MapPin,
  Star,
  Coffee,
} from "lucide-react";
import { useGSAP } from "@gsap/react";
import { fadeUp } from "../utils/animation";

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (heroRef.current) {
        fadeUp(heroRef.current);
      }
    },
    { scope: heroRef }
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="
        relative
        min-h-screen
        w-full
        overflow-hidden
        bg-[#1b110c]
      "
    >
      {/* ================================================= */}
      {/* BACKGROUND IMAGE */}
      {/* ================================================= */}

      <img
        src="/coffee-background2.jpg"
        alt="Coffee House interior"
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          object-center
          scale-105
        "
      />

      {/* Dark cinematic overlay */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-[#160b07]
          via-[#1b100b]/75
          to-[#1b100b]/25
        "
      />

      {/* Warm color glow */}

      <div
        className="
          absolute
          -right-40
          top-1/4
          h-[500px]
          w-[500px]
          rounded-full
          bg-primary/20
          blur-[140px]
        "
      />

      {/* Bottom fade */}

      <div
        className="
          absolute
          inset-x-0
          bottom-0
          h-64
          bg-gradient-to-t
          from-[#1b110c]
          to-transparent
        "
      />

      {/* ================================================= */}
      {/* HERO CONTENT */}
      {/* ================================================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          max-w-[1450px]
          items-center
          px-5
          pb-24
          pt-32
          sm:px-8
          md:px-14
          lg:px-20
        "
      >
        <div
          className="
            grid
            w-full
            grid-cols-1
            items-center
            gap-14
            lg:grid-cols-[1.1fr_0.9fr]
          "
        >
          {/* ================================================= */}
          {/* LEFT SIDE */}
          {/* ================================================= */}

          <div className="max-w-3xl">

            {/* Eyebrow */}

            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
                <Coffee
                  size={15}
                  className="text-primary"
                />
              </div>

              <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
                Welcome to Coffee House
              </span>
            </div>

            {/* Main heading */}

            <h1
              className="
                text-5xl
                font-semibold
                leading-[0.9]
                tracking-[-0.05em]
                text-white
                sm:text-6xl
                md:text-7xl
                lg:text-[92px]
              "
            >
              Slow down.
              <span className="block text-primary">
                Sip better.
              </span>
            </h1>

            {/* Description */}

            <p
              className="
                mt-7
                max-w-xl
                text-base
                leading-7
                text-white/65
                sm:text-lg
              "
            >
              Great coffee doesn't need to be complicated. Just carefully
              selected beans, thoughtful brewing, good food, and a space
              worth staying in.
            </p>

            {/* CTA */}

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              <a
                href="#menu"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  bg-primary
                  px-7
                  py-4
                  text-sm
                  font-semibold
                  text-white
                  shadow-xl
                  shadow-black/30
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-primary/85
                "
              >
                Explore our menu

                <ArrowRight
                  size={17}
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                />
              </a>

              <a
                href="#booking"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/20
                  bg-white/5
                  px-7
                  py-4
                  text-sm
                  font-medium
                  text-white
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:border-primary/50
                  hover:bg-white/10
                "
              >
                Reserve a table
              </a>

            </div>

            {/* ================================================= */}
            {/* SOCIAL PROOF */}
            {/* ================================================= */}

            <div className="mt-10 flex items-center gap-5">

              <div className="flex items-center">

                {[
                  "avatar.jpg",
                  "avatar.webp",
                  "avatar.jpg",
                  "avatar.webp",
                ].map((img, i) => (
                  <img
                    key={`${img}-${i}`}
                    src={`/${img}`}
                    alt="Coffee House customer"
                    className={`
                      h-9
                      w-9
                      rounded-full
                      border-2
                      border-[#1b110c]
                      object-cover
                      ${i > 0 ? "-ml-3" : ""}
                    `}
                  />
                ))}

                <div
                  className="
                    -ml-3
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    border-2
                    border-[#1b110c]
                    bg-primary
                    text-xs
                    font-bold
                    text-white
                  "
                >
                  +
                </div>

              </div>

              <div>
                <div className="flex items-center gap-1 text-primary">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={13}
                      fill="currentColor"
                    />
                  ))}
                </div>

                <p className="mt-1 text-xs text-white/50">
                  Trusted by 100+ returning customers
                </p>
              </div>

            </div>
          </div>

          {/* ================================================= */}
          {/* RIGHT FLOATING CARD */}
          {/* ================================================= */}

          <div className="relative hidden lg:block">

            {/* Decorative circle */}

            <div
              className="
                absolute
                -right-10
                -top-16
                h-72
                w-72
                rounded-full
                border
                border-primary/20
              "
            />

            {/* Image card */}



            {/* ================================================= */}
            {/* FLOATING RATING CARD */}
            {/* ================================================= */}

            <div
              className="
                absolute
                -bottom-8
                -left-14
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-white/15
                bg-[#24160f]/90
                px-5
                py-4
                shadow-2xl
                backdrop-blur-xl
              "
            >
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  bg-primary
                  text-white
                "
              >
                <Star
                  size={19}
                  fill="currentColor"
                />
              </div>

              <div>
                <p className="text-lg font-semibold text-white">
                  4.9/5
                </p>

                <p className="text-[11px] text-white/45">
                  Customer rating
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================= */}
      {/* BOTTOM INFORMATION */}
      {/* ================================================= */}

      <div
        className="
          absolute
          bottom-7
          left-5
          right-5
          z-20
          flex
          items-center
          justify-between
          text-xs
          text-white/40
          sm:left-8
          sm:right-8
          md:left-14
          md:right-14
          lg:left-20
          lg:right-20
        "
      >
        <div className="flex items-center gap-2">
          <MapPin
            size={13}
            className="text-primary"
          />

          <span>Accra, Ghana</span>
        </div>

        <a
          href="#about"
          className="
            hidden
            items-center
            gap-2
            transition
            hover:text-white
            sm:flex
          "
        >
          Discover our story

          <ArrowDown size={13} />
        </a>

        <span className="hidden md:block">
          Freshly brewed every day
        </span>
      </div>
    </section>
  );
};

export default Hero;