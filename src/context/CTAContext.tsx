"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

interface CTAContextType {
  isOpen: boolean;
  openPopup: () => void;
  closePopup: () => void;
  togglePopup: () => void;
}

const CTAContext = createContext<CTAContextType | undefined>(undefined);

export const CTAProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);
  const togglePopup = () => setIsOpen((prev) => !prev);

  return (
    <CTAContext.Provider value={{ isOpen, openPopup, closePopup, togglePopup }}>
      {children}
    </CTAContext.Provider>
  );
};

export const useCTA = () => {
  const context = useContext(CTAContext);
  if (context === undefined) {
    throw new Error('useCTA must be used within a CTAProvider');
  }
  return context;
};
