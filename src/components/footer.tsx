import React from "react";
import { FaInstagram, FaFacebookF, FaTelegramPlane } from "react-icons/fa";

interface FooterItem {
  title: string;
  description: {
    items: string;
    link: string;
  }[];
}

const FooterItems: FooterItem[] = [
  {
    title: "Explore",
    description: [
      { items: "About Us", link: "#about" },
      { items: "Menu", link: "#menu" },
      { items: "Booking", link: "#booking" },
    ],
  },
  {
    title: "Company",
    description: [
      { items: "Our Story", link: "#about" },
      { items: "Community", link: "#community" },
      { items: "Contact", link: "#contact" },
    ],
  },
  {
    title: "Support",
    description: [
      { items: "Help Center", link: "#" },
      { items: "Privacy Policy", link: "#" },
      { items: "Terms", link: "#" },
    ],
  },
];

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-primary text-white px-5 sm:px-8 md:px-15 lg:px-20 pt-14 md:pt-20 pb-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* TOP */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* BRAND */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-white/60">
                Coffee · Community · Creativity
              </span>

              <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold leading-none">
                Coffee
                <br />
                House Shop
              </h2>

              <p className="mt-5 text-white/70 text-sm sm:max-w-md leading-relaxed">
                Bold coffee, calm spaces, and meaningful moments.
                Come in for the coffee, stay for the atmosphere.
              </p>
            </div>

            {/* SOCIALS */}
            <div className="flex items-center gap-3 mt-8">
              <a
                href="#"
                aria-label="Instagram"
                className="
                  w-10 h-10
                  rounded-full
                  border border-white/20
                  flex items-center justify-center
                  hover:bg-white
                  hover:text-primary
                  transition
                "
              >
                <FaInstagram size={17} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="
                  w-10 h-10
                  rounded-full
                  border border-white/20
                  flex items-center justify-center
                  hover:bg-white
                  hover:text-primary
                  transition
                "
              >
                <FaFacebookF size={15} />
              </a>

              <a
                href="#"
                aria-label="Telegram"
                className="
                  w-10 h-10
                  rounded-full
                  border border-white/20
                  flex items-center justify-center
                  hover:bg-white
                  hover:text-primary
                  transition
                "
              >
                <FaTelegramPlane size={16} />
              </a>
            </div>
          </div>

          {/* LINKS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {FooterItems.map((item) => (
              <div key={item.title}>
                <h3 className="text-sm font-semibold uppercase tracking-wider mb-5">
                  {item.title}
                </h3>

                <ul className="space-y-3">
                  {item.description.map((desc) => (
                    <li key={desc.items}>
                      <a
                        href={desc.link}
                        className="
                          text-sm
                          text-white/60
                          hover:text-white
                          transition-colors
                        "
                      >
                        {desc.items}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CONTACT */}
        <div
          className="
            mt-14
            rounded-2xl
            border border-white/10
            bg-white/5
            p-5 sm:p-6
            flex flex-col sm:flex-row
            gap-5
            justify-between
            sm:items-center
          "
        >
          <div>
            <p className="text-xs uppercase tracking-wider text-white/50 mb-1">
              Come say hello
            </p>

            <p className="text-sm text-white/80">
              Accra, Ghana
            </p>
          </div>

          <div className="sm:text-right">
            <a
              href="tel:+233209087766"
              className="block text-sm text-white hover:text-white/70 transition"
            >
              +233 20 908 7766
            </a>

            <a
              href="mailto:coffeehouseshop@gmail.com"
              className="block text-sm text-white/60 hover:text-white transition"
            >
              coffeehouseshop@gmail.com
            </a>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="h-px w-full bg-white/10 my-7" />

        {/* BOTTOM */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
          <p className="text-xs text-white/40">
            © {year} Coffee House Shop. All rights reserved.
          </p>

          <p className="text-xs text-white/40">
            Brewed for the Bold.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
