import { useGSAP } from "@gsap/react";
import React, { useRef, useState } from "react";
import { fadeUp } from "../utils/animation";


const ContactUs: React.FC = () => {
    const contactRef = useRef<HTMLDivElement | null>(null);
            
    useGSAP(() => {
      if (contactRef.current) {
        fadeUp(contactRef.current);
      }
    }, { scope: contactRef });

    const [input, setinput] = useState({
        name: "",
        email: "",
        phone: "",
    })

    const [submitting, isSubmitting] = useState(false);

    const handlechange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value} = event.target;
        setinput((previnput) => ({
            ...previnput,
            [name]: value
        }))
    }


    const submitForm = async (): Promise<void> => {
        isSubmitting(true);
        try{
            console.log(input)
            await new Promise <void> ((res) => setTimeout(res, 3000));
        }catch(error:any){
            console.log(error.message)
        }finally{
            isSubmitting(false)
            setinput({
                name: "",
                phone: "",
                email: ""
            })
        }
    }

    const isformcomplete = 
    input.email.trim() !== "" &&
    input.name.trim() !== "" &&
    input.phone.trim() !== "";


    return (
        <section ref={contactRef} id="booking" className="py-14 md:py-16 lg:py-20 flex items-stretch justify-between max-[640px]:flex-col px-10 min-h-125">

            <div className="leftside sm:w-1/2 w-full">
                <div className="heading mb-3">
                    <h1 className="text-2xl md:text-3xl text-primary font-semibold">Reserve your Creative Space</h1>
                    <p className="text-primary/50 mb-3">reserve a space with us at any time</p>
                    <p className="text-sm"> We offer our spaces for those who want to enjoy a soothing time to have coffee 
                        and spend some alone time on some deep work; and being productive.
                    </p>
                </div>
              <img src={"/coffee-generic1.jpg"} alt="coffeeGeneric1" className="w-full h-90 rounded-md hidden sm:block" />
            </div>

            <div className="rightside h-auto sm:h-auto flex items-center sm:ml-2 sm:bg-secondary/60 rounded-md text-start p-3 md:p-10 lg:p-15 sm:w-1/2 w-full max-[640px]:mt-4">
            <div>
                <h1 className="text-primary text-3xl font-semibold mb-2">Quick Access Booking</h1>
                <p className="text-muted-foreground">Interested in booking a space? <br />
                Simly fill out the form. And we'll reach out to you shortly.
                </p>
                <br />
                <form>
                    <input type="text" placeholder="Your name" name="name" onChange={handlechange} value={input.name} className="w-full my-1 border-2 rounded-md bg-transparent p-3 outline-0 text-sm border-primary/50 "></input>
                    <input type="email" placeholder="your email" name="email" onChange={handlechange} value={input.email} className="w-full my-1 border-2 rounded-md bg-transparent p-3 outline-0 text-sm border-primary/50 "></input>
                    <input type="text" placeholder="phone number" name="phone" onChange={handlechange} value={input.phone} className="w-full my-1 border-2 rounded-md bg-transparent p-3 outline-0 text-sm border-primary/50 "></input>
                    <p className="mb-3 text-primary"> <input type="checkbox" className="rounded-md bg-transparent  border-primary" /> <span className="text-muted-foreground">I agree to the </span> <a href="#" className="cursor-pointer">Privacy Policy</a> </p>
                    <button disabled={submitting || !isformcomplete} onClick={(e) => {e.preventDefault(); submitForm();}} className="w-full p-2 rounded-md bg-primary mt-2 text-white flex items-center justify-center disabled:cursor-not-allowed duration-300"> 
                        {submitting ? (
                        <> 
                        <svg
                          className="animate-spin h-5 w-5 mr-2 text-[#333333]"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-45"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v8H4z"
                          ></path>
                        </svg>submitting </>): "submit"}
                    </button>
                </form>
            </div>
            </div>
        </section>
    )
}

export default ContactUs;