import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import { fadeUp } from "../utils/animation";



const Menu:React.FC = () => {

    const menuRef = useRef<HTMLDivElement | null>(null);

    useGSAP(() => {
      if (menuRef.current) {
      fadeUp(menuRef.current);
    }
    }, { scope: menuRef });

    return(
        <section id="menu" className="max-[640px]:px-5 px-10 md:px-15 lg:px-20 py-15">
        <section  ref={menuRef} className=" bg-secondary/70 md:p-10 p-5 rounded-xl">
            <div className="text-primary">
                <h1 className="text-primary font-semibold text-3xl lg:text-4xl">What fuels the bold</h1>
                <p>The best coffee you can get around you</p>
            </div>
            <div className="grid grid-cols-1 col-span-1 md:grid-cols-3 md:col-span-3 p-1  md:p-5 gap-2">

                <div className="relative mt-10">
                    <div className="absolute z-10 rounded-full h-20 w-20 bg-background border-4 p-1 border-background -top-10 left-1/2 -translate-x-1/2">
                        <img src={"/icon.png"} alt="coffeeImage3" className=" w-full h-full object-cover brightness-60 rounded-full " />
                    </div>
                    <div className="relative w-full h-60 rounded-2xl">
                        <img src={"/coffee-image2.jpg"} alt="coffeeImage3" className=" w-full h-full object-cover brightness-60 rounded-lg " />
                        <div className="absolute text-white inset-0 flex flex-col text-center p-2 items-center justify-center z-5">
                            <h1 className="text-xl font-semibold">Creamy White</h1>
                            <p>Enjoy our best creamy white with milk; best served hot</p>
                        </div>
                    </div>
                </div>

                <div className="relative mt-10">
                    <div className="absolute z-10 rounded-full h-20 w-20 bg-background border-4 p-1 border-background -top-10 left-1/2 -translate-x-1/2">
                        <img src={"/icon.png"} alt="coffeeImage3" className=" w-full h-full object-cover brightness-60 rounded-full " />
                    </div>
                    <div className="relative w-full h-60 rounded-2xl">
                        <img src={"/coffee-image2.jpg"} alt="coffeeImage3" className=" w-full h-full object-cover brightness-60 rounded-lg " />
                        <div className="absolute text-white inset-0 flex flex-col text-center p-2 items-center justify-center z-5">
                            <h1 className="text-xl font-semibold">Dark hot</h1>
                            <p>Enjoy our best dark chocolate coffee; best served hot</p>
                        </div>
                    </div>
                </div>

                <div className="relative mt-10">
                    <div className="absolute z-10 rounded-full h-20 w-20 bg-background border-4 p-1 border-background -top-10 left-1/2 -translate-x-1/2">
                        <img src={"/icon.png"} alt="coffeeImage3" className=" w-full h-full object-cover brightness-60 rounded-full " />
                    </div>
                    <div className="relative w-full h-60 rounded-2xl">
                        <img src={"/coffee-image2.jpg"} alt="coffeeImage3" className=" w-full h-full object-cover brightness-60 rounded-lg " />
                        <div className="absolute text-white inset-0 flex flex-col text-center p-2 items-center justify-center z-5">
                            <h1 className="text-xl font-semibold">All Natural</h1>
                            <p>Enjoy our best coffee with no extra ingredients</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
        </section>
    )
}

export default Menu;