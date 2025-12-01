import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../sections/Header';
import Footer from '../sections/Footer';

const Layout: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset scroll on route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen font-sans text-biotox-900">
      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-nexus-green text-white px-3 py-2 rounded-md z-50"
      >
        Pular para o conteúdo
      </a>

      {/* Header (mantido como componente centralizado) */}
      <Header isScrolled={isScrolled} />

      {/* Main area with offset for sticky header */}
      <main id="main-content" className="flex-grow w-full pt-24 lg:pt-28">
        <Outlet />
      </main>

      {/* Footer (componente existente) */}
      <Footer />
    </div>
  );
};

export default Layout;
