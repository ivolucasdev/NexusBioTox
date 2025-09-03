import React from 'react';
import { Fish } from 'lucide-react';
import { LOGOS } from '../../assets/images';
import { COMPANY_INFO } from '../../data/constants';

interface LogoProps {
  className?: string;
  variant?: 'icon-only' | 'full' | 'horizontal';
  theme?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '',
  variant = 'full',
  theme = 'light'
}) => {
  // Função para renderizar apenas o ícone
  const renderIcon = () => (
    <div className="w-12 h-12 md:w-16 md:h-16 bg-nexus-600 rounded-full flex items-center justify-center">
      <Fish className="w-6 h-6 md:w-8 md:h-8 text-white" />
    </div>
  );

  // Função para renderizar logo completo
  const renderFullLogo = () => (
    <div className={`flex items-center space-x-3 ${className}`}>
      {renderIcon()}
      <div>
        <h1 className={`text-xl md:text-2xl font-bold ${
          theme === 'light' ? 'text-nexus-600' : 'text-white'
        }`}>
          {COMPANY_INFO.name}
        </h1>
        <p className={`text-xs md:text-sm -mt-1 ${
          theme === 'light' ? 'text-nexus-500' : 'text-nexus-300'
        }`}>
          {COMPANY_INFO.tagline}
        </p>
      </div>
    </div>
  );

  // Função para renderizar versão horizontal (quando houver SVG)
  const renderHorizontalLogo = () => {
    // Quando tivermos o SVG, usar:
    // return <img src={LOGOS.horizontal} alt={`${COMPANY_INFO.name} ${COMPANY_INFO.tagline}`} className={className} />;
    
    // Por enquanto, usar versão full
    return renderFullLogo();
  };

  switch (variant) {
    case 'icon-only':
      return renderIcon();
    case 'horizontal':
      return renderHorizontalLogo();
    case 'full':
    default:
      return renderFullLogo();
  }
};
