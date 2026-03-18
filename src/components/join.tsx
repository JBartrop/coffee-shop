import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
// import { useNavigate } from "react-router-dom";
import { fadeUp } from "../utils/animation";



const Join:React.FC = () => {
    const joinRef = useRef<HTMLDivElement | null>(null);
        
    useGSAP(() => {
      if (joinRef.current) {
        fadeUp(joinRef.current);
      }
    }, { scope: joinRef });
    return(
        <section className="p-2 md:p-4 lg:px-20 my-20 ">

            {/* <div className='header text-center mb-8'>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="text-primary">Explore the </span>Zetstories platoform
              </h1>
              <p className="text-muted-foreground">
                learn the recognition secrets shared by creators around the world.
              </p>
            </div> */}

            <div ref={joinRef} className="body lg:py-30 rounded-xl py-20 md:px-10 sm:px-4 p-1 relative overflow-hidden">
                <div className="absolute inset-0  before:content-[''] before:absolute before:inset-0">
                  <img src={"/coffee-background3.jpeg"}  alt="joinImage"  className="w-full h-full object-cover  brightness-60  z-1" />
                </div>

                  {/* Glass Text at Top Right */}
                <div className="absolute top-6 right-6 z-10">
                  <div className="backdrop-blur-md bg-white/20 border border-white/20 rounded-lg px-4 py-2 shadow-lg">
                    <p className="text-white text-sm font-light tracking-wider">
                      <span className="font-semibold">Connect</span> · join today
                    </p>
                  </div>
                </div>

                 <div className="container relative text-white z-2 text-left">
                    <h2 className="text-white text-4xl font-bold mb-2">
                      Sign Up For Our Newsletter.
                    </h2>
                    <p>connect with our community wherever you are to get the latest updates</p>
                    <input type="email" placeholder="enter your email" className="py-1 px-2 outline-0 border rounded-md block my-1 w-80 bg-background text-foreground border-secondary" />
                    <button
                      className="bg-primary my-3 button rounded-lg p-2 border border-secondary text-white w-40"
                    >
                      Join Today
                    </button>
                 </div>

                   {/* Glass Text at Bottom left */}
                <div className="absolute bottom-6 left-6 z-10">
                  <div className="backdrop-blur-md bg-white/20 border border-white/20 rounded-lg px-4 py-2 shadow-lg">
                    <p className="text-white text-sm font-light tracking-wider">
                      <span className="font-semibold">Community</span> · connect
                    </p>
                  </div>
                </div>
            </div>
            

        </section>
    )
}

export default Join;