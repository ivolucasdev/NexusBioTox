import React from 'react';
import { LOGOS } from '../../assets/images';

interface LogoWithTextProps {
  className?: string;
  theme?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'gradient' | 'colorful';
}

export const LogoWithText: React.FC<LogoWithTextProps> = ({ 
  className = '',
  theme = 'light',
  size = 'md',
  variant = 'gradient'
}) => {
  const sizeClasses = {
    sm: 'h-12',
    md: 'h-16',
    lg: 'h-20'
  };

  const logoSrc = theme === 'dark' 
    ? LOGOS.vertical[variant] || LOGOS.vertical.gradient
    : LOGOS.vertical[variant] || LOGOS.vertical.gradient;

  return (
    <img
      src={logoSrc}
      alt="Nexus BioTox"
      className={`${sizeClasses[size]} w-auto hover:opacity-80 transition-opacity ${className}`}
    />
  );
};
