import React, {
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

interface NavbarProps {
  id: number;
  name: string;
  icon?: ReactNode;
  link: string;
  onClick?: () => void;
}

const menuItems: NavbarProps[] = [
  {
    id: 1,
    name: "Home",
    link: "#home",
  },
  {
    id: 2,
    name: "About",
    link: "#about",
  },
  {
    id: 3,
    name: "Menu",
    link: "#menu",
  },
  {
    id: 4,
    name: "Booking",
    link: "#booking",
  },
  {
    id: 5,
    name: "Contact",
    link: "#contact",
  },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  /* --------------------------------
     ACTIVE SECTION
  -------------------------------- */

  useEffect(() => {
    const handleHashChange = () => {
      setActive(window.location.hash || "#home");
    };

    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  /* --------------------------------
     NAVBAR SCROLL EFFECT
  -------------------------------- */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      if (open) {
        setOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [open]);

  /* --------------------------------
     CLOSE MOBILE MENU OUTSIDE
  -------------------------------- */

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        open &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  /* --------------------------------
     FUNCTIONS
  -------------------------------- */

  const toggleMenu = () => {
    setOpen((prev) => !prev);
  };

  const handleNavigation = (link: string) => {
    setActive(link);
    setOpen(false);
  };

  return (
    <header>
      {/* ================= NAVBAR ================= */}

      <nav
        className={`
          fixed
          top-4
          left-1/2
          -translate-x-1/2
          z-[100]
          w-[92%]
          max-w-[1250px]
          transition-all
          duration-500
          rounded-2xl
          border
          ${
            scrolled
              ? "bg-background/85 border-primary/30 shadow-2xl shadow-black/20"
              : "bg-background/45 border-white/20"
          }
          backdrop-blur-xl
        `}
      >
        <div className="px-5 md:px-7 py-4 flex items-center justify-between">
          
          {/* ================= LOGO ================= */}

          <a
            href="#home"
            onClick={() => handleNavigation("#home")}
            className="group flex items-center gap-3"
          >
            {/* Coffee mark */}
            <div
              className="
                w-9
                h-9
                rounded-full
                border
                border-primary/40
                bg-primary/10
                flex
                items-center
                justify-center
                text-primary
                transition
                duration-300
                group-hover:bg-primary
                group-hover:text-white
              "
            >
              <span className="text-lg">☕</span>
            </div>

            <div className="leading-none">
              <h1 className="text-primary font-bold text-lg tracking-wide">
                Coffee House
              </h1>

              <p className="text-primary/50 text-[9px] uppercase tracking-[0.25em] mt-1">
                Brewed for the bold
              </p>
            </div>
          </a>

          {/* ================= DESKTOP MENU ================= */}

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => {
              const isActive = active === item.link;

              return (
                <a
                  key={item.id}
                  href={item.link}
                  onClick={() => handleNavigation(item.link)}
                  className={`
                    relative
                    text-sm
                    font-medium
                    transition-all
                    duration-300
                    group
                    ${
                      isActive
                        ? "text-primary"
                        : "text-primary/65 hover:text-primary"
                    }
                  `}
                >
                  {item.name}

                  {/* underline */}
                  <span
                    className={`
                      absolute
                      -bottom-2
                      left-0
                      h-[2px]
                      rounded-full
                      bg-primary
                      transition-all
                      duration-300
                      ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }
                    `}
                  />
                </a>
              );
            })}
          </div>

          {/* ================= DESKTOP CTA ================= */}

          <a
            href="#booking"
            onClick={() => handleNavigation("#booking")}
            className="
              hidden
              md:flex
              items-center
              gap-2
              bg-primary
              text-white
              px-5
              py-2.5
              rounded-full
              text-sm
              font-medium
              transition-all
              duration-300
              hover:bg-primary/85
              hover:scale-105
              shadow-lg
              shadow-primary/10
            "
          >
            Book a Table
            <span className="text-base">→</span>
          </a>

          {/* ================= MOBILE BUTTON ================= */}

          <button
            ref={hamburgerRef}
            onClick={toggleMenu}
            aria-label="Toggle navigation"
            aria-expanded={open}
            className="
              md:hidden
              relative
              w-10
              h-10
              rounded-full
              border
              border-primary/30
              bg-primary/10
              flex
              items-center
              justify-center
              transition-all
              duration-300
              hover:bg-primary/20
            "
          >
            <div className="relative w-5 h-4">
              <span
                className={`
                  absolute
                  left-0
                  w-5
                  h-[2px]
                  bg-primary
                  rounded-full
                  transition-all
                  duration-300
                  ${
                    open
                      ? "top-2 rotate-45"
                      : "top-0"
                  }
                `}
              />

              <span
                className={`
                  absolute
                  left-0
                  top-2
                  w-5
                  h-[2px]
                  bg-primary
                  rounded-full
                  transition-all
                  duration-300
                  ${
                    open
                      ? "opacity-0"
                      : "opacity-100"
                  }
                `}
              />

              <span
                className={`
                  absolute
                  left-0
                  w-5
                  h-[2px]
                  bg-primary
                  rounded-full
                  transition-all
                  duration-300
                  ${
                    open
                      ? "top-2 -rotate-45"
                      : "top-4"
                  }
                `}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* ================= MOBILE MENU ================= */}

      <div
        ref={mobileMenuRef}
        className={`
          fixed
          z-[90]
          top-[90px]
          left-1/2
          -translate-x-1/2
          w-[92%]
          max-w-[1250px]
          rounded-2xl
          border
          border-primary/20
          bg-background/95
          backdrop-blur-xl
          shadow-2xl
          shadow-black/30
          overflow-hidden
          transition-all
          duration-500
          md:hidden
          ${
            open
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-5 invisible"
          }
        `}
      >
        <div className="p-5">
          
          {/* Mobile menu heading */}

          <div className="px-3 pb-4 mb-2 border-b border-primary/10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary/40">
              Coffee House
            </p>

            <p className="text-primary/70 text-sm mt-1">
              Good coffee. Good moments.
            </p>
          </div>

          {/* Links */}

          <div className="space-y-1">
            {menuItems.map((item) => {
              const isActive = active === item.link;

              return (
                <a
                  key={item.id}
                  href={item.link}
                  onClick={() => handleNavigation(item.link)}
                  className={`
                    flex
                    items-center
                    justify-between
                    px-4
                    py-3.5
                    rounded-xl
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-primary hover:bg-primary/10"
                    }
                  `}
                >
                  <span className="font-medium">
                    {item.name}
                  </span>

                  <span
                    className={`
                      text-lg
                      transition-transform
                      duration-300
                      ${
                        isActive
                          ? "translate-x-0"
                          : "-translate-x-2 opacity-40"
                      }
                    `}
                  >
                    →
                  </span>
                </a>
              );
            })}
          </div>

          {/* Mobile CTA */}

          <a
            href="#booking"
            onClick={() => handleNavigation("#booking")}
            className="
              mt-4
              flex
              items-center
              justify-center
              gap-2
              w-full
              bg-primary
              text-white
              py-3.5
              rounded-xl
              font-medium
              transition
              hover:bg-primary/85
            "
          >
            Book a Table
            <span>→</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
