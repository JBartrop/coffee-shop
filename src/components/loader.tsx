import React from "react";



const Loader: React.FC = () => {

    const texts =[
        "coffee is best served hot",
        "What is best than hot coffe",
        "start your day right with coffee",
        "What a way to start your day", 
        "Enjoy with goodness; coffee", 
        "Coffee for everyone any time", 
        "Feel refreshed with coffee",    
    ]


    return (
            <section className="loader">
            
                <div className="Loader overflow-hidden bg-secondary/70 flex z-1000 h-screen w-full fixed items-center justify-center text-center min-h-screen sm:p-20 font-(family-name:--font-geist-sans">
                    <div className="flex flex-col items-center  gap-6">
                        <div className="w-30 h-30 border-4 border-t-transparent border-primary rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <img src={"/apple-touch-icon.png"} alt={"cofeeImage"} width={50} height={50} />
                        </div>
                        <h1 className="mb-2 text-primary font-bold text-2xl">{texts[Math.floor(Math.random() * texts.length)]}</h1>
                    </div>
                </div>
                
        </section>

    )
}

export default Loader;
