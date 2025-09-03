/**
 * Configurações para otimização de imagens
 * Pode ser usado com plugins do Vite para otimização automática
 */

export const IMAGE_OPTIMIZATION = {
  // Formatos suportados por ordem de preferência
  formats: ['webp', 'avif', 'jpg', 'png'] as const,
  
  // Tamanhos responsivos padrão
  breakpoints: {
    mobile: 768,
    tablet: 1024,
    desktop: 1920,
  },
  
  // Qualidade para diferentes tipos
  quality: {
    high: 90,
    medium: 75,
    low: 60,
  },
  
  // Configurações específicas por tipo de imagem
  settings: {
    logos: {
      format: 'svg',
      fallback: 'png',
      quality: 'high',
    },
    photos: {
      format: 'webp',
      fallback: 'jpg',
      quality: 'medium',
    },
    thumbnails: {
      format: 'webp',
      fallback: 'jpg',
      quality: 'low',
      maxWidth: 400,
    },
    hero: {
      format: 'webp',
      fallback: 'jpg',
      quality: 'high',
      breakpoints: true,
    },
  },
} as const;

/**
 * Gera srcset para imagens responsivas
 */
export const generateSrcSet = (basePath: string, sizes: number[]): string => {
  return sizes
    .map(size => `${basePath}?w=${size}&format=webp ${size}w`)
    .join(', ');
};

/**
 * Gera sources para diferentes formatos
 */
export const generateSources = (basePath: string, formats: string[]) => {
  return formats.map(format => ({
    srcSet: `${basePath}?format=${format}`,
    type: `image/${format}`,
  }));
};
