import { useGSAP } from "@gsap/react";
import React, { useRef, useState } from "react";
import { fadeUp } from "../utils/animation";

const Join: React.FC = () => {
  const joinRef = useRef<HTMLDivElement | null>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useGSAP(
    () => {
      if (joinRef.current) {
        fadeUp(joinRef.current);
      }
    },
    { scope: joinRef }
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="my-16 px-5 md:my-20 md:px-10 lg:px-20 lg:my-28">
      <div
        ref={joinRef}
        className="relative min-h-[520px] overflow-hidden rounded-3xl shadow-2xl"
      >
        {/* Background */}
        <img
          src="/coffee-background3.jpeg"
          alt="Coffee House community"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.45] transition duration-700 hover:scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-primary/20" />

        {/* Decorative glow */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/20 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />

        {/* Top badge */}
        <div className="absolute right-5 top-5 z-10 md:right-8 md:top-8">
          <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
            <p className="text-xs font-medium tracking-widest text-white/90">
              CONNECT <span className="mx-1 text-white/40">·</span> JOIN TODAY
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex min-h-[520px] items-center px-6 py-20 sm:px-10 md:px-16 lg:px-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
              Stay in the loop
            </p>

            <h2 className="max-w-xl text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
              Good coffee.
              <span className="block text-primary">
                Better company.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/70 md:text-base">
              Join the Coffee House community and get the latest updates,
              seasonal drinks, special offers, and stories delivered straight
              to your inbox.
            </p>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex w-full max-w-lg flex-col gap-3 sm:flex-row"
            >
              <div className="flex flex-1 items-center rounded-xl border border-white/20 bg-white/10 px-4 backdrop-blur-md transition focus-within:border-primary/60 focus-within:bg-white/15">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Your email address"
                  required
                  className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-white/40"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/80 hover:shadow-lg"
              >
                Join Today
              </button>
            </form>

            {/* Success */}
            {submitted && (
              <p className="mt-4 text-sm font-medium text-primary">
                You&apos;re in. Welcome to the Coffee House community.
              </p>
            )}

            <p className="mt-4 text-xs text-white/40">
              No spam. Just coffee, community and occasional good news.
            </p>
          </div>
        </div>

        {/* Bottom badge */}
        <div className="absolute bottom-5 left-5 z-10 md:bottom-8 md:left-8">
          <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
            <p className="text-xs tracking-widest text-white/70">
              COMMUNITY <span className="mx-1 text-white/30">·</span> COFFEE
              <span className="mx-1 text-white/30">·</span> CONNECTION
            </p>
          </div>
        </div>

        {/* Decorative circle */}
        <div className="pointer-events-none absolute bottom-[-100px] right-[-60px] hidden h-72 w-72 rounded-full border border-white/10 md:block" />
      </div>
    </section>
  );
};

export default Join;