import React from 'react';
import { LOGOS, LABORATORY } from '../../assets/images';

interface ImageComponentProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Componente reutilizável para imagens com otimizações
 */
export const Image: React.FC<ImageComponentProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
}) => {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={(e) => {
        // Fallback para imagem padrão se não encontrar
        const target = e.target as HTMLImageElement;
        target.src = '/images/placeholder.jpg';
      }}
    />
  );
};

/**
 * Exemplo de uso das imagens em componentes
 */
export const ExampleImageUsage: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* Logo da empresa */}
      <Image
        src={LOGOS.primary}
        alt="NexusBioTox Logo"
        className="w-32 h-32"
        loading="eager"
      />

      {/* Galeria do laboratório */}
      <div className="grid grid-cols-2 gap-4">
        <Image
          src={LABORATORY.overview}
          alt="Visão geral do laboratório"
          className="w-full h-64 object-cover rounded-lg"
        />
        <Image
          src={LABORATORY.microscope}
          alt="Microscópio para pesquisa"
          className="w-full h-64 object-cover rounded-lg"
        />
      </div>
    </div>
  );
};
