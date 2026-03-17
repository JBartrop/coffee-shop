import React from "react";



const Hero:React.FC = () => {
    return(
        <section id="#home" className="h-lvh md:h-[70vh] lg:h-[80vh] max-w-325  lg:p-20 p-5 md:p-10 relative w-full bg-background overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="/coffee-background2.jpg"
                alt="cofeeshop-Hero"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 bg-opacity-40" />
            </div>
            <div className="relative z-10 flex flex-col items-left justify-center h-full text-white text-left px-4">
                <h1>Welcome to Grind Coffee house</h1>
                <p>Brewed for the bold</p>
                <p>
                  <button className="cursor-pointer" onClick={() => console.log("i was clicked")}>
                    book your spot
                  </button>
                </p>
                

                <div>
                    <p>over 100+</p>
                    <p>returning customers</p>
                </div>
            </div>
        </section>
    )
}

export default Hero;