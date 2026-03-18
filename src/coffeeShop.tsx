import React from "react";
import Hero from "./components/hero";
import About from "./components/about";
import Menu from "./components/menu";
import Join from "./components/join";



const CoffeeShop: React.FC = () => {

    return (
        <section className="max-w-325 ">
            <Hero />
            <About />
            <Menu />
            <Join />
        </section>
    )
}

export default CoffeeShop;