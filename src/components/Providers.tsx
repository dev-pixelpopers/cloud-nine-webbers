"use client";

import { useState, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Preloader } from '@/components/Preloader';
import { CTAProvider } from '@/context/CTAContext';
import { CTAPopup } from '@/components/CTAPopup';
import { CareerProvider } from '@/context/CareerContext';
import { CareerApplicationPopup } from '@/components/CareerApplicationPopup';

export const Providers = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(() => new QueryClient());
  const [isLoading, setIsLoading] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <CTAProvider>
        <CareerProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <CTAPopup />
            <CareerApplicationPopup />

            <AnimatePresence mode="wait">
              {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
            </AnimatePresence>

            {/* Keyed remount reveals the page after the preloader so entrance
                animations play exactly as they did behind the SPA preloader,
                while the server-rendered markup stays in the document for SEO. */}
            <div key={isLoading ? 'loading' : 'ready'} className={isLoading ? 'invisible' : undefined}>
              {children}
            </div>
          </TooltipProvider>
        </CareerProvider>
      </CTAProvider>
    </QueryClientProvider>
  );
};
