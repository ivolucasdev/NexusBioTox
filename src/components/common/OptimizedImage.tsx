import React from 'react';
import useImageOptimization from '../../hooks/useImageOptimization';
import { Loader2 } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  loading?: 'lazy' | 'eager';
  objectFit?: 'cover' | 'contain' | 'fill';
  sizes?: string;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  placeholder,
  loading = 'lazy',
  objectFit = 'cover',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
}) => {
  const { imageSrc, isLoaded, isError } = useImageOptimization({
    src,
    placeholder,
    loading
  });

  if (isError) {
    return (
      <div className={`bg-secondary-100 flex items-center justify-center ${className}`}>
        <span className="text-secondary-500 text-sm">Erro ao carregar imagem</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-secondary-100 flex items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-secondary-400" />
        </div>
      )}
      <img
        src={imageSrc}
        alt={alt}
        data-src={src}
        className={`
          w-full h-full transition-opacity duration-300
          ${objectFit === 'cover' ? 'object-cover' : objectFit === 'contain' ? 'object-contain' : 'object-fill'}
          ${isLoaded ? 'opacity-100' : 'opacity-0'}
        `}
        sizes={sizes}
        loading={loading}
        decoding="async"
      />
    </div>
  );
};

export default OptimizedImage;
