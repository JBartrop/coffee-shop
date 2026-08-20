"use client";

import { useGSAP } from "@gsap/react";
import React, { useRef, useState } from "react";
import { fadeUp } from "../utils/animation";

interface FormData {
  name: string;
  email: string;
  phone: string;
}

const ContactUs: React.FC = () => {
  const contactRef = useRef<HTMLDivElement | null>(null);

  const [input, setInput] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
  });

  const [submitting, setSubmitting] = useState(false);

  useGSAP(() => {
    if (contactRef.current) {
      fadeUp(contactRef.current);
    }
  }, { scope: contactRef });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isFormComplete =
    input.name.trim() !== "" &&
    input.email.trim() !== "" &&
    input.phone.trim() !== "";

  const submitForm = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!isFormComplete || submitting) return;

    setSubmitting(true);

    try {
      // Replace this with your actual booking API later
      console.log("Booking request:", input);

      await new Promise<void>((resolve) =>
        setTimeout(resolve, 2000)
      );

      setInput({
        name: "",
        email: "",
        phone: "",
      });
    } catch (error) {
      console.error("Booking failed:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={contactRef}
      id="booking"
      className="px-5 sm:px-8 lg:px-20 py-16 md:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">

        {/* LEFT — INFORMATION */}
        <div className="flex flex-col justify-between bg-secondary/40 rounded-2xl p-6 md:p-8">

          <div>
            <span className="inline-block text-xs uppercase tracking-[0.25em] text-primary/60 mb-3">
              Reservations
            </span>

            <h2 className="text-primary text-3xl md:text-4xl font-semibold leading-tight">
              Reserve your
              <br />
              creative space.
            </h2>

            <p className="text-primary/60 mt-3 max-w-md">
              A quiet corner, a great cup of coffee, and enough space
              to think. Reserve your spot and make the most of your time.
            </p>

            <p className="text-sm text-primary/80 mt-5 max-w-md">
              Whether you're working solo, meeting a friend, or simply
              looking for somewhere peaceful to slow down, our space is
              designed for you.
            </p>
          </div>

          <div className="mt-8">
            <img
              src="/coffee-generic1.jpg"
              alt="Coffee shop interior"
              className="w-full h-64 md:h-80 object-cover rounded-xl"
            />
          </div>
        </div>

        {/* RIGHT — FORM */}
        <div className="bg-secondary/60 rounded-2xl p-6 md:p-8 flex items-center">

          <div className="w-full">
            <div className="mb-7">
              <span className="text-xs uppercase tracking-[0.25em] text-primary/50">
                Quick access
              </span>

              <h2 className="text-primary text-2xl md:text-3xl font-semibold mt-2">
                Book a spot
              </h2>

              <p className="text-muted-foreground text-sm mt-2">
                Fill in your details and we'll get back to you shortly.
              </p>
            </div>

            <form onSubmit={submitForm} className="space-y-4">

              {/* NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-primary mb-1"
                >
                  Your name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={input.name}
                  onChange={handleChange}
                  autoComplete="name"
                  className="
                    w-full
                    border
                    border-primary/30
                    rounded-lg
                    bg-background/30
                    p-3
                    outline-none
                    text-sm
                    text-primary
                    placeholder:text-primary/30
                    focus:border-primary
                    focus:ring-1
                    focus:ring-primary
                    transition
                  "
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-primary mb-1"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={input.email}
                  onChange={handleChange}
                  autoComplete="email"
                  className="
                    w-full
                    border
                    border-primary/30
                    rounded-lg
                    bg-background/30
                    p-3
                    outline-none
                    text-sm
                    text-primary
                    placeholder:text-primary/30
                    focus:border-primary
                    focus:ring-1
                    focus:ring-primary
                    transition
                  "
                />
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm text-primary mb-1"
                >
                  Phone number
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="+233 20 000 0000"
                  value={input.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  className="
                    w-full
                    border
                    border-primary/30
                    rounded-lg
                    bg-background/30
                    p-3
                    outline-none
                    text-sm
                    text-primary
                    placeholder:text-primary/30
                    focus:border-primary
                    focus:ring-1
                    focus:ring-primary
                    transition
                  "
                />
              </div>

              {/* PRIVACY */}
              <label className="flex items-start gap-2 text-sm text-muted-foreground cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-1 accent-primary"
                />

                <span>
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-primary underline underline-offset-2"
                  >
                    Privacy Policy
                  </a>
                </span>
              </label>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={!isFormComplete || submitting}
                className="
                  w-full
                  rounded-lg
                  bg-primary
                  text-white
                  py-3
                  mt-2
                  font-medium
                  flex
                  items-center
                  justify-center
                  gap-2
                  transition-all
                  hover:bg-primary/85
                  disabled:opacity-40
                  disabled:cursor-not-allowed
                "
              >
                {submitting ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />

                      <path
                        className="opacity-80"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>

                    Booking...
                  </>
                ) : (
                  "Reserve My Spot"
                )}
              </button>

            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactUs;
