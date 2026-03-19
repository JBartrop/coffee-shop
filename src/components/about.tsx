import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import { fadeUp } from "../utils/animation";

const About:React.FC = () => {

    const serviceRef = useRef<HTMLDivElement | null>(null);
    const aboutRef = useRef<HTMLDivElement | null>(null);
  
    useGSAP(() => {
      if (serviceRef.current) {
      fadeUp(serviceRef.current);
    }
    }, { scope: serviceRef });

    useGSAP(() => {
      if (aboutRef.current) {
      fadeUp(aboutRef.current);
    }
    }, { scope: aboutRef });


    return (
        <section id="about">
        <section ref={serviceRef} className="max-[640px]:mx-5 mx-10 md:mx-15 lg:mx-20 mt-15 grid grid-cols-1 p-5 rounded-2xl bg-secondary/70 col-span-1 md:grid-cols-3 md:col-span-3 gap-2">

            <div className="w-full relative h-40">
                  {/* Glass Text at Top Right */}
                <div className="absolute top-3 right-6 z-10">
                  <div className="backdrop-blur-md bg-white/20 border border-white/20 rounded-lg px-4 py-1 shadow-lg">
                    <p className="text-white text-sm font-light tracking-wider">
                      <span className="font-semibold">Cream</span>
                    </p>
                  </div>
                </div>

                <img src={"/coffee-image3.jpg"} alt="coffeeImage3" className=" w-full h-full object-cover brightness-60 rounded-lg " />
                <div className="absolute text-white inset-0 flex flex-col text-center p-2 items-center justify-center z-5">
                    <h1 className="text-xl font-semibold">Elegance in White</h1>
                    <p>Enjoy the best of the coffee today; in richness</p>
                </div>
            </div>

            <div className="w-full relative h-40">
                 {/* Glass Text at Top Right */}
                <div className="absolute top-3 right-6 z-10">
                  <div className="backdrop-blur-md bg-white/20 border border-white/20 rounded-lg px-4 py-1 shadow-lg">
                    <p className="text-white text-sm font-light tracking-wider">
                      <span className="font-semibold">Dark</span>
                    </p>
                  </div>
                </div>

                <img src={"/coffee-image3.jpg"} alt="coffeeImage3" className=" w-full h-full object-cover brightness-60 rounded-lg " />
                {/* <div className="absolute inset-0 bg-black/30 rounded-lg" /> */}
                <div className="absolute text-white inset-0 flex flex-col text-center p-2 items-center justify-center z-5">
                    <h1 className="text-xl font-semibold">Beauty in Black</h1>
                    <p>Rich in all flavours; in richness of cream</p>
                </div>
            </div>

            <div className="w-full relative h-40">
                 {/* Glass Text at Top Right */}
                <div className="absolute top-3 right-6 z-10">
                  <div className="backdrop-blur-md bg-white/20 border border-white/20 rounded-lg px-4 py-1 shadow-lg">
                    <p className="text-white text-sm font-light tracking-wider">
                      <span className="font-semibold">Milk</span>
                    </p>
                  </div>
                </div>

                <img src={"/coffee-image3.jpg"} alt="coffeeImage3" className=" w-full h-full object-cover brightness-60 rounded-lg " />
                <div className="absolute text-white inset-0 flex flex-col text-center p-2 items-center justify-center z-5">
                    <h1 className="text-xl font-semibold">Fullness of the Day</h1>
                    <p>Start your day with the best; enjoy the day</p>
                </div>
            </div>

        </section>


        <section ref={aboutRef} className="flex items-stretch flex-col-reverse sm:flex-row text-start justify-between  gap-4 max-[640px]:p-5 p-10 md:p-15 lg:p-20">
            <div className="leftside sm:w-1/2 w-full bg-secondary/50 rounded-lg p-5">
                <h1 className="text-primary font-semibold text-3xl lg:text-4xl">About the Vibe</h1>
                <p className="text-primary text-sm">about the coffee shop house</p>

                {/* broken line  */}
                <div className="flex  gap-2 w-40 mt-6">
                  <div className="h-1 bg-primary w-full rounded-full" />
                  <div className="h-1 bg-primary w-2/3 rounded-full" />
                  <div className="h-1 bg-primary w-1/3 rounded-full" />
                </div>
                <div className="mt-2">
                    <p>At Coffee Shop house, we believe coffee is more than just a drink—it’s an experience.
                         Built for those who appreciate bold flavors and meaningful moments, our space blends rich aromas.
                        We carefully source our beans and craft each brew with precision, 
                        ensuring every visit delivers consistency and character. Whether you're here to start your morning, 
                        meet friends, or unwind.
                    </p>
                </div>
            </div>
            <div className="rightside sm:w-1/2 w-full rounded-lg">
                <img src={"/coffee-image1.jpg"} alt="coffeeImage1" className=" w-full h-full rounded-lg " />
            </div>
        </section>


        </section>
    )
}

export default About;