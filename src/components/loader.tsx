import React, { useEffect, useState } from "react";

const texts = [
  "Coffee is best served hot.",
  "Start your day right with coffee.",
  "A better day starts with coffee.",
  "Enjoy the goodness of every cup.",
  "Coffee for everyone, anytime.",
  "Feel refreshed. Feel inspired.",
  "Brewed for the bold.",
];

const Loader: React.FC = () => {
  const [text, setText] = useState("");

  useEffect(() => {
    const randomText =
      texts[Math.floor(Math.random() * texts.length)];

    setText(randomText);
  }, []);

  return (
    <section className="fixed inset-0 z-[9999] bg-background flex items-center justify-center overflow-hidden">
      <div className="relative flex flex-col items-center text-center px-6">

        {/* Decorative glow */}
        <div className="absolute w-64 h-64 rounded-full bg-primary/10 blur-3xl" />

        {/* Loader circle */}
        <div className="relative w-28 h-28 flex items-center justify-center">

          {/* Outer spinning ring */}
          <div
            className="
              absolute
              inset-0
              rounded-full
              border-[3px]
              border-primary/20
              border-t-primary
              animate-spin
            "
          />

          {/* Inner circle */}
          <div
            className="
              w-20
              h-20
              rounded-full
              bg-secondary
              border
              border-primary/20
              flex
              items-center
              justify-center
              shadow-lg
            "
          >
            <img
              src="/apple-touch-icon.png"
              alt="Coffee House Shop"
              className="w-12 h-12 object-contain rounded-full"
            />
          </div>
        </div>

        {/* Brand */}
        <h1
          className="
            mt-8
            text-primary
            text-2xl
            md:text-3xl
            font-semibold
            tracking-wide
          "
        >
          Coffee House Shop
        </h1>

        {/* Quote */}
        <p
          className="
            mt-2
            text-primary/60
            text-sm
            max-w-xs
            min-h-5
          "
        >
          {text}
        </p>

        {/* Loading dots */}
        <div className="flex items-center gap-1.5 mt-5">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse [animation-delay:150ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse [animation-delay:300ms]" />
        </div>

      </div>
    </section>
  );
};

export default Loader;
