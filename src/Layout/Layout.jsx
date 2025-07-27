
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Components/Shared/Navbar';
import Footer from '../Components/Shared/Footer';


const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col justify-between bg-base-100 text-base-content">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-6">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
