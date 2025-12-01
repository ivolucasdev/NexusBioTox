import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LOGOS } from '../../assets/images';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'gradient' | 'colorful' | 'white' | 'black';
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '',
  size = 'md',
  variant = 'gradient'
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-14',
    lg: 'h-16 md:h-20'
  };

  const logoSrc = LOGOS.horizontal[variant] || LOGOS.horizontal.gradient;
  const location = useLocation();

  const handleClick = (e: React.MouseEvent) => {
    if (location.pathname === '/') {
      // already on home — smooth scroll to top instead of navigating
      e.preventDefault();
      try { window.scrollTo({ top: 0, left: 0, behavior: 'smooth' }); } catch (err) { /* noop */ }
    }
  };

  return (
    <Link to="/" onClick={handleClick}>
      <img
        src={logoSrc}
        alt="Nexus BioTox"
        className={`${sizeClasses[size]} w-auto hover:opacity-80 transition-transform transform hover:scale-105 cursor-pointer ${className}`}
      />
    </Link>
  );
};
