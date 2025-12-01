import React, { useState, useRef, useEffect } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { Navigation } from '../ui/Navigation';
import { LanguageSelector } from '../ui/LanguageSelector';
import { Container } from '../ui';
import { NAVIGATION_ITEMS } from '../../data/constants';
import { useMobileMenu } from '../../hooks/useMobileMenu';

type HeaderProps = {
  isScrolled?: boolean;
};

export const Header: React.FC<HeaderProps> = ({ isScrolled = false }) => {
  const { isMobileMenuOpen, toggleMobileMenu } = useMobileMenu();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isSearchOpen) searchInputRef.current?.focus();
  }, [isSearchOpen]);

  // Procura o item de contato nos NAVIGATION_ITEMS para usar a rota canônica
  const contactHref = NAVIGATION_ITEMS.find((item) => {
    const label = (item.label ?? '').toString().toLowerCase();
    const href = (item.href ?? '').toString().toLowerCase();
    return label.includes('contat') || href.includes('contat');
  })?.href ?? '/contatos';

  const headerClass = `sticky top-0 z-50 backdrop-filter backdrop-blur-md transition-all duration-200 ${isScrolled ? 'bg-white shadow-sm' : 'bg-white/60'}`;

  return (
    <header className={headerClass} role="banner" aria-label="Site Header">
      <Container>
        <div className="flex justify-between items-center h-16 md:h-18 lg:h-20">
          <Logo size="lg" />

          <Navigation items={NAVIGATION_ITEMS} variant="desktop" />

          <div className="flex items-center space-x-4">
            <div className="relative">
              <button aria-label="Abrir busca" onClick={() => setIsSearchOpen((s) => !s)} className="p-2 rounded hover:bg-gray-100" aria-expanded={isSearchOpen}>
                <Search className="w-5 h-5 text-gray-600" aria-hidden="true" />
              </button>

              {isSearchOpen && (
                <form action="/blog" method="get" className="absolute right-0 mt-2">
                  <label htmlFor="site-search" className="sr-only">Pesquisar</label>
                  <div className="flex items-center bg-white rounded-full shadow-sm overflow-hidden">
                    <input id="site-search" ref={searchInputRef} name="q" type="search" placeholder="Pesquisar" className="px-4 py-2 w-60 text-sm focus:outline-none" />
                    <button type="submit" className="px-3 py-2 bg-[#007bff] text-white">OK</button>
                    <button type="button" onClick={() => setIsSearchOpen(false)} aria-label="Fechar busca" className="px-2">✕</button>
                  </div>
                </form>
              )}
            </div>

            <LanguageSelector />

            <Link to={contactHref} className="hidden lg:inline-block bg-[#28a745] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#218838] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#28a74533]">
              Solicite um orçamento
            </Link>

            <button 
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 text-gray-600 hover:text-gray-800 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden">
            {/* Overlay */}
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" aria-hidden="true" onClick={toggleMobileMenu}></div>

            <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-xl transform transition-transform duration-300" role="dialog" aria-modal="true">
              <div className="flex items-center justify-between p-4 border-b">
                <Logo size="sm" />
                <button onClick={toggleMobileMenu} aria-label="Fechar menu" className="p-2">
                  <X className="w-6 h-6 text-gray-700" />
                </button>
              </div>
              <div className="p-6">
                <Navigation items={NAVIGATION_ITEMS} variant="mobile" />
              </div>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
};

export default Header;
