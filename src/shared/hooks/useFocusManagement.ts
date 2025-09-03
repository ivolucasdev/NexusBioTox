import { useRef, useCallback } from 'react';

/**
 * Hook para gerenciar foco e acessibilidade em modais e componentes interativos
 */
export const useFocusManagement = () => {
  const previousActiveElement = useRef<HTMLElement | null>(null);

  const trapFocus = useCallback((element: HTMLElement) => {
    previousActiveElement.current = document.activeElement as HTMLElement;
    element.focus();
  }, []);

  const restoreFocus = useCallback(() => {
    if (previousActiveElement.current) {
      previousActiveElement.current.focus();
      previousActiveElement.current = null;
    }
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent, containerRef: React.RefObject<HTMLElement>) => {
    if (e.key !== 'Tab' || !containerRef.current) return;

    const focusableElements = containerRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }, []);

  return {
    trapFocus,
    restoreFocus,
    handleKeyDown,
  };
};
