"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

interface CareerContextType {
  isOpen: boolean;
  selectedPosition: string | null;
  openPopup: (position?: string) => void;
  closePopup: () => void;
}

const CareerContext = createContext<CareerContextType | undefined>(undefined);

export const CareerProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<string | null>(null);

  const openPopup = (position?: string) => {
    setSelectedPosition(position || null);
    setIsOpen(true);
  };
  
  const closePopup = () => {
    setIsOpen(false);
  };

  return (
    <CareerContext.Provider value={{ isOpen, selectedPosition, openPopup, closePopup }}>
      {children}
    </CareerContext.Provider>
  );
};

export const useCareer = () => {
  const context = useContext(CareerContext);
  if (context === undefined) {
    throw new Error('useCareer must be used within a CareerProvider');
  }
  return context;
};
