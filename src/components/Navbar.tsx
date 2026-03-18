import React, { type ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

interface NavbarProps{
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
        link: "#home"
    },
    {
        id: 2,
        name: "About",
        link: "#about"
    },
    {
        id: 3,
        name: "Booking",
        link: "#booking"
    },
    {
        id: 4,
        name: "Menu",
        link: "#menu"
    },
    {
        id: 5,
        name: "Contact",
        link: "#contact"
    },
]


const Navbar: React.FC = () => {

    // const location = useParams();
    // const currentpathname = location.pathname


    const [open, isOpen] = useState(false);
    const [active, setActive] = useState("#home");
    // console.log(active)
    

useEffect(() => {
    const handleHashChange = () => {
        setActive(window.location.hash);
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
        window.removeEventListener("hashchange", handleHashChange);
    };
}, [active]);

    const mobileMenuRef = useRef<HTMLDivElement>(null);
    const hamburgerRef = useRef<HTMLButtonElement>(null);

    const toggleopen = () => {
        isOpen(!open)
    }

    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                open &&
                mobileMenuRef.current && 
                !mobileMenuRef.current.contains(event.target as Node) &&
                hamburgerRef.current &&
                !hamburgerRef.current.contains(event.target as Node)
            ) {
                isOpen(false);
            }
        };

        const handleScroll = () => {
            if (open) {
                isOpen(false);
            }
        };

        
        if (open) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('scroll', handleScroll);
        }

        
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('scroll', handleScroll);
        };
    }, [open]);

    

    return (
        <section>
            <header>
                <nav className="fixed bg-background/5 bg-opacity-50 backdrop-blur-sm max-w-310  ease-in-out p-5 rounded-lg border-background/40 border text-foreground top-8 left-1/2 transform -translate-x-1/2 w-11/12 h-17.5 z-100 duration-300">
                    {/* desktop */}
                    <div className="max-w-325 mx-auto sm:flex hidden justify-between items-center ">
                        <div className="icon">
                           <h1 className="text-xl text-primary font-bold"><a href="/">Coffee shop</a></h1>
                        </div>
                        <div>
                            <ul className="flex items-center">
                                {menuItems.map((item) => {
                                    const isActive = active === item.link;
                                    return(
                                        <li key={item.id} className={`md:ml-5 ml-3 duration-300 text-primary hover:text-primary font-semibold ${isActive  ? " underline underline-offset-6 decoration-white " : "text-background-700"}`}>
                                            <Link to={item.link} onClick={() => setActive(item.link)}>
                                                {item.name}
                                            </Link>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                        <button className="bg-primary text-white px-5 py-2 rounded-full text-sm">
                          Sign Up
                        </button>
                    </div>
                    
                    {/* mobile */}
                    <div className=" mx-auto sm:hidden flex justify-between relative items-center "> 
                        <div className="icon">
                            <h1 className="text-xl text-primary font-bold"><a href="/">Coffee shop</a></h1>
                        </div>
                        <button ref={hamburgerRef} onClick={toggleopen}  className="hamburger relative inline-flex justify-center items-center  outline-offset-2 h-6 w-8 text-[#9d978b]">
                            <span className={`menu ${open ? "open" : ""}`}></span>
                            <span className={`menu ${open ? "open" : ""}`}></span>
                            <span className={`menu ${open ? "open" : ""}`}></span>
                        </button>
                        
                    </div>


                </nav>
                <div ref={mobileMenuRef} className={`mobileMenu ${open ? "menu-open z-50 shadow-lg shadow-gray-900 fixed " : ""}`}>
                    <ul className="">
                        {menuItems.map((item) => {
                            const isActive = active === item.link;
                            return(
                                <li key={item.id} className={`m-5 text-left hover:text-secondary duration-300 ${isActive  ? " text-primary font-bold" : "text-background-700"}`}>
                                    <Link to={item.link} onClick={() => {toggleopen(), setActive(item.link)}} >
                                        {item.name}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </header>
        </section>
    )
}

export default Navbar;