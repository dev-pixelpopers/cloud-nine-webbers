"use client";

import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Cross-section floating elements that travel across the page during scroll
 * These create visual continuity and a connected journey feel
 */
export const ScrollElements = () => {
  const { scrollYProgress } = useScroll();

  // Transform values for different elements
  const lineY = useTransform(scrollYProgress, [0, 1], ['0vh', '400vh']);
  const lineOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  
  const circle1Y = useTransform(scrollYProgress, [0, 1], ['10vh', '350vh']);
  const circle1Scale = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0.5, 1, 0.8, 0.3]);
  
  const circle2Y = useTransform(scrollYProgress, [0, 1], ['30vh', '420vh']);
  const circle2X = useTransform(scrollYProgress, [0, 0.5, 1], ['0vw', '5vw', '-3vw']);
  
  const marker1Y = useTransform(scrollYProgress, [0, 1], ['20vh', '380vh']);
  const markerRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Vertical accent line - left side */}
      <motion.div
        className="absolute left-8 w-px h-32 brand-gradient opacity-30"
        style={{ y: lineY, opacity: lineOpacity }}
      />

      {/* Vertical accent line - right side (delayed) */}
      <motion.div
        className="absolute right-12 w-px h-24"
        style={{ 
          y: useTransform(scrollYProgress, [0, 1], ['15vh', '380vh']),
          opacity: useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 0.4, 0.4, 0]),
          background: 'linear-gradient(180deg, transparent, hsl(172 100% 39% / 0.3), hsl(205 100% 35% / 0.3), transparent)'
        }}
      />

      {/* Small circle indicator */}
      <motion.div
        className="absolute left-6 w-2 h-2 rounded-full"
        style={{ 
          y: circle1Y,
          scale: circle1Scale,
          background: 'hsl(172 100% 39% / 0.5)'
        }}
      />

      {/* Larger soft circle */}
      <motion.div
        className="absolute right-16 w-8 h-8 rounded-full border border-primary/10"
        style={{ 
          y: circle2Y,
          x: circle2X,
          opacity: useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.6, 0.6, 0])
        }}
      />

      {/* Diamond marker */}
      <motion.div
        className="absolute left-10 w-3 h-3 border border-primary/20"
        style={{ 
          y: marker1Y,
          rotate: markerRotate,
          opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 0.5, 0.5, 0])
        }}
      />

      {/* Horizontal progress line at top */}
      <motion.div
        className="fixed top-0 left-0 h-0.5 brand-gradient z-50"
        style={{ width: progressWidth }}
      />

      {/* Section number indicator */}
      <motion.div
        className="fixed left-6 bottom-8 font-mono text-xs text-muted-foreground/50"
        style={{ 
          opacity: useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0])
        }}
      >
        <motion.span style={{ 
          opacity: useTransform(scrollYProgress, [0, 0.15], [1, 0]) 
        }}>01</motion.span>
        <motion.span 
          className="absolute left-0"
          style={{ 
            opacity: useTransform(scrollYProgress, [0.15, 0.17, 0.30, 0.32], [0, 1, 1, 0]) 
          }}
        >02</motion.span>
        <motion.span 
          className="absolute left-0"
          style={{ 
            opacity: useTransform(scrollYProgress, [0.32, 0.34, 0.48, 0.50], [0, 1, 1, 0]) 
          }}
        >03</motion.span>
        <motion.span 
          className="absolute left-0"
          style={{ 
            opacity: useTransform(scrollYProgress, [0.50, 0.52, 0.65, 0.67], [0, 1, 1, 0]) 
          }}
        >04</motion.span>
        <motion.span 
          className="absolute left-0"
          style={{ 
            opacity: useTransform(scrollYProgress, [0.67, 0.69, 0.80, 0.82], [0, 1, 1, 0]) 
          }}
        >05</motion.span>
        <motion.span 
          className="absolute left-0"
          style={{ 
            opacity: useTransform(scrollYProgress, [0.82, 0.84, 1], [0, 1, 1]) 
          }}
        >06</motion.span>
      </motion.div>
    </div>
  );
};
