import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { NavigationItem } from '../../types';

interface NavigationProps {
  items: NavigationItem[];
  className?: string;
  variant?: 'desktop' | 'mobile';
}

export const Navigation: React.FC<NavigationProps> = ({
  items,
  className = '',
  variant = 'desktop'
}) => {
  const location = useLocation();
  const { t } = useTranslation();
  
  // Map navigation keys
  const getNavigationKey = (label: string): string => {
    const normalized = label
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/\s+/g, '');

    const labelMap: Record<string, string> = {
      'inicio': 'navigation.home',
      'sobrenos': 'navigation.about',
      'omodelo': 'navigation.model',
      'servicos': 'navigation.services',
      'blog': 'navigation.blog',
      'contatos': 'navigation.contact'
    };
    return labelMap[normalized] || label;
  };
  
  const baseClasses = variant === 'desktop' 
    ? 'hidden lg:flex items-center space-x-8'
    : 'flex flex-col space-y-4';

  return (
    <nav className={`${baseClasses} ${className}`}>
      {items.map((item) => {
        const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/') || (item.href !== '/' && location.pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            to={item.href}
            className={
              variant === 'desktop'
                ? isActive
                  ? 'bg-nexus-600 text-white px-4 py-2 rounded-sm hover:bg-nexus-700 transition-colors'
                  : 'text-biotox-700 hover:text-nexus-600 border-b-2 border-transparent hover:border-nexus-600 pb-1 transition-all'
                : isActive
                  ? 'text-nexus-600 font-medium px-4 py-2'
                  : 'text-biotox-700 hover:text-nexus-600 px-4 py-2 transition-colors'
            }
          >
            {t(getNavigationKey(item.label))}
          </Link>
        );
      })}
    </nav>
  );
};
