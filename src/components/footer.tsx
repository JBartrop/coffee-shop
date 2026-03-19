import React from "react";

interface FooterProps{
    title:string;
    description:{
        items:string;
        link:string;
    }[];
}

const FooterItems: FooterProps[] = [
    // {
    //     title: "Zetstories",
    //     description: [
    //         { items: "Overview", link: "/" },
    //         { items: "Apps", link: "/" },
    //         { items: "Usage", link: "/" },
    //     ]
    // },
    {
        title: "Platform",
        description: [
            { items: "Featured", link: "#" },
            { items: "Integration", link: "#" },
            { items: "Pricing", link: "#" },
            { items: "Reporting", link: "#" },
        ]
    },
    {
        title: "Company",
        description: [
            { items: "About Us", link: "#about" },
            { items: "Menu", link: "#menu" },
            { items: "Booking", link: "#booking" },
            { items: "Contact", link: "#contact" },
        ]
    },
    {
        title: "Support",
        description: [
            { items: "Documentation", link: "#" },
            { items: "Community", link: "#" },
            { items: "Help Center", link: "#" },
            { items: "Privacy Policy", link: "#" },
        ]
    },
    // {
    //     title: "Links",
    //     description: [
    //         { items: "Home", link: "/" },
    //         { items: "About", link: "/about" },
    //         { items: "Terms", link: "/terms" },
    //         { items: "Privacy Policy", link: "/privacy" },
    //         { items: "Blog", link: "/blog" },
    //         { items: "Rules", link: "/rules" },
    //     ]
    // }
]



const Footer:React.FC = () => {
    const getDate = new Date().getFullYear();

    return(
        <section id="contact" className="bg-primary text-white p-5 md:p-15 lg:p-20">

            <div className="flex flex-col sm:flex-row gap-2 p-4 items-center">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white [-webkit-text-stroke:2px_theme(colors.secondary)]">
                      Coffee House Shop
                    </h1>
                </div>
                <div className=" w-full md:px-10 ">
                   <div className="grid grid-cols-3 sm:grid-cols-3">
                        {FooterItems.map((item, index) => (
                            <div key={index} className="m-5">
                                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                                <ul>
                                    {item.description.map((desc, descIndex) => (
                                        <li key={descIndex} className="mb-2">
                                            <a href={desc.link} className="text-secondary hover:text-primary">
                                                {desc.items}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="h-px w-10/12 mx-auto bg-secondary rounded-full my-5" />
            <div className="flex justify-between max-[640px]:flex-col max-[640px]:text-center">
                <div>
                    <p className="text-sm text-secondary"><a href="tel:+233209087766">+233209087766</a></p>
                    <p className="text-secondary text-sm"><a href="mailto:coffeehouseshop@gmail.com">coffeehouseshop@gmail.com</a></p>
                </div>

                <div>
                    <p className="text-secondary"> &copy; {getDate} Coffee house shop</p>
                </div>

            </div>
        </section>
    )
}

export default Footer;