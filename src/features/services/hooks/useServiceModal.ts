import { useState } from 'react';

export const useServiceModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentServiceIndex, setCurrentServiceIndex] = useState<number | null>(null);

  const open = (index: number) => {
    setCurrentServiceIndex(index);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setCurrentServiceIndex(null);
  };

  return { isOpen, currentServiceIndex, open, close };
};

export default useServiceModal;
