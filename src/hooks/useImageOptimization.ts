import { useState, useEffect } from 'react';

interface ImageOptimizationOptions {
  src: string;
  placeholder?: string;
  loading?: 'lazy' | 'eager';
}

export const useImageOptimization = ({
  src,
  placeholder = '/api/placeholder/400/300',
  loading = 'lazy'
}: ImageOptimizationOptions) => {
  const [imageSrc, setImageSrc] = useState(placeholder);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const img = new Image();
    
    img.onload = () => {
      setImageSrc(src);
      setIsLoaded(true);
    };
    
    img.onerror = () => {
      setIsError(true);
      setIsLoaded(true);
    };

    // Lazy loading support
    if (loading === 'lazy') {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            img.src = src;
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      const element = document.querySelector(`[data-src="${src}"]`);
      if (element) observer.observe(element);

      return () => observer.disconnect();
    } else {
      img.src = src;
    }
  }, [src, loading]);

  return { imageSrc, isLoaded, isError };
};

export default useImageOptimization;
