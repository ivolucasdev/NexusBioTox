import React from 'react';
import { Link } from 'react-router-dom';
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

  return (
    <Link to="/">
      <img
        src={logoSrc}
        alt="Nexus BioTox"
        className={`${sizeClasses[size]} w-auto hover:opacity-80 transition-opacity cursor-pointer ${className}`}
      />
    </Link>
  );
};
