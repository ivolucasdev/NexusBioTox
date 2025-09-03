import { useState, useCallback } from 'react';

export interface UseModalReturn<T = unknown> {
  isOpen: boolean;
  data: T | null;
  openModal: (modalData?: T) => void;
  closeModal: () => void;
}

/**
 * Hook customizado para gerenciamento de modais
 * Gerencia estado de abertura/fechamento e dados do modal
 */
export const useModal = <T = unknown>(): UseModalReturn<T> => {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState<T | null>(null);

  const openModal = useCallback((modalData?: T) => {
    if (modalData) {
      setData(modalData);
    }
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setData(null);
  }, []);

  return {
    isOpen,
    data,
    openModal,
    closeModal,
  };
};

/**
 * useAccessibility
 * - skipToContent: foca o elemento principal (id 'main' por padrão) para suportar 'skip link'.
 * - trapFocus: implementação mínima para trancar foco dentro de um container (modal).
 */
export function useAccessibility() {
  const skipToContent = useCallback((id = 'main') => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) {
      el.setAttribute('tabindex', '-1');
      (el as HTMLElement).focus();
      el.removeAttribute('tabindex');
    }
  }, []);

  const trapFocus = useCallback((container: HTMLElement | null) => {
    if (!container) return () => {};
    const nodeList = container.querySelectorAll('a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])');
    const focusable = Array.from(nodeList) as HTMLElement[];
    if (focusable.length === 0) return () => {};
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function handleKey(e: KeyboardEvent) {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    container.addEventListener('keydown', handleKey as EventListener);
    return () => container.removeEventListener('keydown', handleKey as EventListener);
  }, []);

  return { skipToContent, trapFocus };
}

