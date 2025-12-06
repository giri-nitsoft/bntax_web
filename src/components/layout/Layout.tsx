import React from 'react';
import Header from './Header';
import Footer from '../Footer';

import GrainOverlay from '../ui/GrainOverlay';
import CustomCursor from '../ui/CustomCursor';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-white text-[#111] font-sans">
            <CustomCursor />
            <GrainOverlay />
            <Header />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
