import React, { useEffect, useState } from 'react'
import { Outlet } from "react-router-dom";
import Navbar from '../components/Navbar';
import Loader from '../components/loader';
import Footer from '../components/footer';
// import ScrollToTop from '../components/scrollToTop';


const MainLayout: React.FC = () => {
    const [Loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    })

    if (Loading) return <Loader />;
    return (
        <section className='max-w-325 '>
            {/* <ScrollToTop /> */}
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer />
        </section>
    )
}

export default MainLayout;