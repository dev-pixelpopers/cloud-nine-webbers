"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader = ({ onComplete }: PreloaderProps) => {
  const [isExiting, setIsExiting] = useState(false);
  const [showFullLogo, setShowFullLogo] = useState(false);

  useEffect(() => {
    // Show icon first, then slide in full logo
    const logoTimer = setTimeout(() => {
      setShowFullLogo(true);
    }, 800);

    // Start exit animation after logo animation completes
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 2400);

    // Complete preloader after exit animation
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting ? (
        <motion.div
          className="fixed inset-0 z-[100] bg-white flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Logo container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="relative flex flex-col items-center"
          >
            {/* Logo animation container - combined icon + text */}
            <div className="relative flex items-center justify-center">
              {/* Icon - always visible on left, appears first with animation */}
              <motion.div
                className="relative z-10 flex-shrink-0"
                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  rotate: 0
                }}
                transition={{ 
                  duration: 0.6, 
                  ease: [0.23, 1, 0.32, 1]
                }}
              >
                <img
                  src="/assets/logo-icon.png"
                  alt="Cloud9"
                  className="h-16 md:h-24 w-auto"
                />
              </motion.div>

              {/* Logo text - slides in from right of icon */}
              <motion.div
                className="overflow-hidden flex items-center"
                initial={{ width: 0, marginLeft: 0 }}
                animate={{ 
                  width: showFullLogo ? 'auto' : 0,
                  marginLeft: showFullLogo ? 12 : 0
                }}
                transition={{ 
                  duration: 0.8, 
                  ease: [0.23, 1, 0.32, 1]
                }}
              >
                <motion.div
                  className="flex flex-col whitespace-nowrap"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ 
                    opacity: showFullLogo ? 1 : 0, 
                    x: showFullLogo ? 0 : -30 
                  }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.2,
                    ease: [0.23, 1, 0.32, 1]
                  }}
                >
                  <span className="text-3xl md:text-5xl font-bold tracking-tight leading-none">
                    <span className="text-foreground">CLOUD</span>
                    <span className="brand-gradient-text">9</span>
                  </span>
                  <span className="text-lg md:text-2xl font-bold tracking-[0.2em] text-foreground bg-foreground text-white px-2 py-0.5 mt-1 rounded-full">
                    WEBBERS
                  </span>
                </motion.div>
              </motion.div>
            </div>

            {/* Accent line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ 
                scaleX: showFullLogo ? 1 : 0, 
                opacity: showFullLogo ? 1 : 0 
              }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="h-0.5 w-48 mt-6 brand-gradient origin-center"
            />
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          className="fixed inset-0 z-[100] bg-white flex items-center justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="flex flex-col items-center">
            {/* Combined logo for exit state */}
            <div className="flex items-center">
              <img
                src="/assets/logo-icon.png"
                alt="Cloud9"
                className="h-16 md:h-24 w-auto"
              />
              <div className="ml-3 flex flex-col whitespace-nowrap">
                <span className="text-3xl md:text-5xl font-bold tracking-tight leading-none">
                  <span className="text-foreground">CLOUD</span>
                  <span className="brand-gradient-text">9</span>
                </span>
                <span className="text-lg md:text-2xl font-bold tracking-[0.2em] text-foreground bg-foreground text-white px-2 py-0.5 mt-1 rounded-full">
                  WEBBERS
                </span>
              </div>
            </div>
            <div className="h-0.5 w-48 mt-6 brand-gradient" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
