import React from 'react';
import { Search, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { Navigation } from '../ui/Navigation';
import { LanguageSelector } from '../ui/LanguageSelector';
import { Container } from '../ui';
import { NAVIGATION_ITEMS } from '../../data/constants';
import { useMobileMenu } from '../../hooks/useMobileMenu';

export const Header: React.FC = () => {
  const { isMobileMenuOpen, toggleMobileMenu } = useMobileMenu();

  // Procura o item de contato nos NAVIGATION_ITEMS para usar a rota canônica
  const contactHref = NAVIGATION_ITEMS.find((item) => {
    const label = (item.label ?? '').toString().toLowerCase();
    const href = (item.href ?? '').toString().toLowerCase();
    return label.includes('contat') || href.includes('contat');
  })?.href ?? '/contatos';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50" role="banner" aria-label="Site Header">
      <Container>
        <div className="flex justify-between items-center h-24 md:h-28">
          <Logo size="lg" />

          <Navigation items={NAVIGATION_ITEMS} variant="desktop" />

          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 text-nexus-600 cursor-pointer hover:text-nexus-green-600 transition-colors" />
            
            <LanguageSelector />

            <Link to={contactHref} className="hidden lg:inline-block bg-nexus-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-nexus-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-nexus-300">
              Solicite um orçamento
            </Link>

            <button 
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 text-nexus-600 hover:text-nexus-green-600 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-biotox-200 py-4">
            <Navigation items={NAVIGATION_ITEMS} variant="mobile" />
          </div>
        )}
      </Container>
    </header>
  );
};
