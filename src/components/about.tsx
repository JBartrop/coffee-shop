import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import { fadeUp } from "../utils/animation";

const About: React.FC = () => {
  const serviceRef = useRef<HTMLDivElement | null>(null);
  const aboutRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (serviceRef.current) {
        fadeUp(serviceRef.current);
      }
    },
    { scope: serviceRef }
  );

  useGSAP(
    () => {
      if (aboutRef.current) {
        fadeUp(aboutRef.current);
      }
    },
    { scope: aboutRef }
  );

  const highlights = [
    {
      label: "Cream",
      title: "Elegance in White",
      description:
        "Smooth, balanced and beautifully crafted for moments worth slowing down for.",
      image: "/coffee-image3.jpg",
    },
    {
      label: "Dark",
      title: "Beauty in Black",
      description:
        "Deep, bold flavours created for coffee lovers who like their mornings strong.",
      image: "/coffee-image3.jpg",
    },
    {
      label: "Milk",
      title: "Fullness of the Day",
      description:
        "A comforting blend of richness and warmth to start your day right.",
      image: "/coffee-image3.jpg",
    },
  ];

  return (
    <section id="about" className="overflow-hidden">

      {/* ================================================= */}
      {/* HIGHLIGHTS */}
      {/* ================================================= */}

      <section
        ref={serviceRef}
        className="mx-5 mt-16 md:mx-10 md:mt-20 lg:mx-20"
      >
        {/* Section heading */}
        <div className="mb-8 max-w-xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary/60">
            Crafted with intention
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
            More than coffee.
          </h2>

          <p className="mt-3 text-sm leading-6 text-primary/70 md:text-base">
            Every cup, every detail and every corner of our space is designed
            to create an experience worth coming back to.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="group relative h-72 overflow-hidden rounded-2xl border border-primary/10 bg-secondary/40 shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover brightness-[0.55] transition duration-700 group-hover:scale-105 group-hover:brightness-[0.7]"
              />

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Label */}
              <div className="absolute right-4 top-4">
                <div className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md">
                  <span className="text-xs font-medium tracking-widest text-white">
                    {item.label}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-5 text-white/70">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================================================= */}
      {/* ABOUT */}
      {/* ================================================= */}

      <section
        ref={aboutRef}
        className="mx-5 flex flex-col gap-6 py-16 sm:mx-10 sm:py-20 md:mx-15 lg:mx-20 lg:flex-row lg:items-stretch lg:py-28"
      >
        {/* Text */}
        <div className="flex w-full flex-col justify-center rounded-2xl border border-primary/10 bg-secondary/40 p-7 sm:p-10 lg:w-1/2 lg:p-14">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary/50">
              Our story
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
              About the Vibe
            </h2>

            <p className="mt-2 text-sm text-primary/50">
              A place made for good coffee and good company.
            </p>

            {/* Decorative line */}
            <div className="mt-7 flex h-1 w-32 gap-1.5">
              <span className="w-full rounded-full bg-primary" />
              <span className="w-2/3 rounded-full bg-primary/60" />
              <span className="w-1/3 rounded-full bg-primary/30" />
            </div>
          </div>

          <div className="mt-7 space-y-4 text-sm leading-7 text-primary/75 md:text-base">
            <p>
              At Coffee House, we believe coffee is more than just a drink —
              it&apos;s an experience.
            </p>

            <p>
              Built for people who appreciate bold flavours and meaningful
              moments, our space brings together rich aromas, thoughtful
              design, and genuinely good coffee.
            </p>

            <p>
              We carefully source our beans and craft every brew with
              precision, ensuring every visit delivers consistency,
              character, and something worth remembering.
            </p>
          </div>

          {/* Small stats */}
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-primary/10 pt-7">
            <div>
              <p className="text-xl font-bold text-primary">100+</p>
              <p className="mt-1 text-xs text-primary/50">
                Happy customers
              </p>
            </div>

            <div>
              <p className="text-xl font-bold text-primary">10+</p>
              <p className="mt-1 text-xs text-primary/50">
                Coffee blends
              </p>
            </div>

            <div>
              <p className="text-xl font-bold text-primary">∞</p>
              <p className="mt-1 text-xs text-primary/50">
                Good moments
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="group relative min-h-[420px] w-full overflow-hidden rounded-2xl lg:w-1/2">
          <img
            src="/coffee-image1.jpg"
            alt="Coffee House interior"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

          {/* Floating quote */}
          <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/20 bg-black/20 p-5 backdrop-blur-md">
            <p className="text-sm italic leading-6 text-white/90">
              &ldquo;Good coffee. Slow moments. Great company.&rdquo;
            </p>
          </div>
        </div>
      </section>
    </section>
  );
};

export default About;