import React from "react";
import Hero from "./components/hero";
import About from "./components/about";



const CoffeeShop: React.FC = () => {

    return (
        <section className="max-w-325 ">
            <Hero />
            <About />
        </section>
    )
}

export default CoffeeShop;