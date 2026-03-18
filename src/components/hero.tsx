import React, { useRef } from "react";
import { fadeUp } from "../utils/animation";
import { useGSAP } from "@gsap/react";



const Hero:React.FC = () => {

    const heroRef = useRef<HTMLDivElement | null>(null);
    
      useGSAP(() => {
        if (heroRef.current) {
        fadeUp(heroRef.current);
      }
      }, { scope: heroRef });

    return(
        <section id="home" 
        className="h-lvh md:h-[90vh] lg:h-[90vh] max-w-325  bg-cover bg-center relative w-full bg-background overflow-hidden"
        style={{ backgroundImage: "url('/coffee-background2.jpg')" }}
        >
          <div className="absolute inset-0 bg-secondary/30 bg-opacity-40" />

          <div className="relative z-10 mt-20 flex  items-center h-[calc(100%-80px)] px-10 md:px-20">
          <div className="backdrop-blur-sm bg-background/10 border border-background/50 rounded-2xl p-8 max-w-md shadow-lg">
          
           <p className="italic text-sm mb-1">Welcome to</p>

           <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
             Coffee House Shop
           </h1>

           <p className="text-sm text-primary mt-2 mb-6">
             Brewed for the Bold.
           </p>

           <button className="bg-primary text-white px-6 py-3 rounded-full text-sm mb-6 hover:bg-primary/80 transition">
             Book Your Spot
           </button>

           <div className="flex items-center">
             <div className="text-sm text-primary mr-2">
               <p className="text-xl font-semibold">Over 100+ </p>
               <p className="text-xs">Returning customers</p>
             </div>

             <div className="flex mt-3">
               {["avatar.jpg", "avatar.webp", "avatar.jpg", "avatar.webp"].map((img, i) => (
                 <img
                   key={i}
                   src={`/${img}`}
                   alt="customer"
                   className={`w-8 h-8 rounded-full border-2 border-white object-cover ${
                     i !== 0 ? "-ml-4" : ""
                   }`}
                 />
               ))}
             </div>
           </div>
         </div>
        </div>
        </section>
    )
}




// const Hero: React.FC = () => {
//   return (
//     <section
//       className="relative h-screen w-full bg-cover bg-center"
//       style={{ backgroundImage: "url('/coffee-background2.jpg')" }}
//     >

//       {/* Content */}
//       <div className="relative z-10 flex items-center h-[calc(100%-80px)] px-10 md:px-20">
//         <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-8 max-w-md shadow-lg">
          
//           <p className="italic text-sm mb-1">Welcome to</p>

//           <h1 className="text-4xl md:text-5xl font-bold text-[#4a2c1d] leading-tight">
//             Grindhouse Cafe
//           </h1>

//           <p className="text-sm text-[#6b3e26] mt-2 mb-6">
//             Brewed for the Bold.
//           </p>

//           <button className="bg-[#6b3e26] text-white px-6 py-3 rounded-full text-sm mb-6 hover:bg-[#5a321d] transition">
//             Book Your Spot
//           </button>

//           <div>
//             <p className="text-sm text-[#4a2c1d]">
//               Over 100+ Returning customers
//             </p>

//             <div className="flex mt-3">
//               {["1.jpg", "2.jpg", "3.jpg", "4.jpg"].map((img, i) => (
//                 <img
//                   key={i}
//                   src={`/avatars/${img}`}
//                   alt="customer"
//                   className={`w-8 h-8 rounded-full border-2 border-white object-cover ${
//                     i !== 0 ? "-ml-3" : ""
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

export default Hero;