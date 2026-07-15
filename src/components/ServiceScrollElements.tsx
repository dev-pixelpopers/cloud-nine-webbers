"use client";

import { motion, useScroll, useTransform } from 'framer-motion';

interface ServiceScrollElementsProps {
  serviceNumber: string;
}

/**
 * Premium cross-section floating elements for service pages
 * Creates visual continuity with brand-colored scroll indicators
 */
export const ServiceScrollElements = ({ serviceNumber }: ServiceScrollElementsProps) => {
  const { scrollYProgress } = useScroll();

  // Transform values for different elements
  const lineY = useTransform(scrollYProgress, [0, 1], ['0vh', '300vh']);
  const lineOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  
  const circle1Y = useTransform(scrollYProgress, [0, 1], ['10vh', '250vh']);
  const circle1Scale = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0.5, 1, 0.8, 0.3]);
  
  const circle2Y = useTransform(scrollYProgress, [0, 1], ['30vh', '320vh']);
  const circle2X = useTransform(scrollYProgress, [0, 0.5, 1], ['0vw', '5vw', '-3vw']);
  
  const marker1Y = useTransform(scrollYProgress, [0, 1], ['20vh', '280vh']);
  const markerRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Vertical accent line - left side with brand gradient */}
      <motion.div
        className="absolute left-8 w-px h-40"
        style={{ 
          y: lineY, 
          opacity: lineOpacity,
          background: 'linear-gradient(180deg, hsl(172 100% 39% / 0.5), hsl(205 100% 35% / 0.3), transparent)',
        }}
      />

      {/* Vertical accent line - right side */}
      <motion.div
        className="absolute right-12 w-px h-32"
        style={{ 
          y: useTransform(scrollYProgress, [0, 1], ['15vh', '280vh']),
          opacity: useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 0.5, 0.5, 0]),
          background: 'linear-gradient(180deg, transparent, hsl(172 100% 39% / 0.4), hsl(205 100% 35% / 0.4), transparent)'
        }}
      />

      {/* Floating brand circle - teal */}
      <motion.div
        className="absolute left-6 w-3 h-3 rounded-full"
        style={{ 
          y: circle1Y,
          scale: circle1Scale,
          background: 'linear-gradient(135deg, hsl(172 100% 39%), hsl(205 100% 35%))',
          boxShadow: '0 0 20px hsl(172 100% 39% / 0.3)',
        }}
      />

      {/* Orbit ring */}
      <motion.div
        className="absolute right-16 w-10 h-10 rounded-full"
        style={{ 
          y: circle2Y,
          x: circle2X,
          opacity: useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.5, 0.5, 0]),
          border: '1px solid hsl(172 100% 39% / 0.3)',
        }}
      />

      {/* Diamond marker with brand color */}
      <motion.div
        className="absolute left-10 w-3 h-3"
        style={{ 
          y: marker1Y,
          rotate: markerRotate,
          opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 0.6, 0.6, 0]),
          background: 'linear-gradient(135deg, hsl(172 100% 39% / 0.4), hsl(205 100% 35% / 0.4))',
        }}
      />

      {/* Premium progress bar at top */}
      <motion.div
        className="fixed top-0 left-0 h-[3px] z-50"
        style={{ 
          width: progressWidth,
          background: 'linear-gradient(90deg, hsl(172 100% 39%), hsl(205 100% 35%))',
          boxShadow: '0 0 10px hsl(172 100% 39% / 0.5)',
        }}
      />

      {/* Service number indicator with brand styling */}
      <motion.div
        className="fixed left-6 bottom-8"
        style={{ 
          opacity: useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0])
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full brand-gradient" />
          <span className="font-mono text-xs text-muted-foreground/60 tracking-wider">{serviceNumber}</span>
        </div>
      </motion.div>

      {/* Floating accent bar */}
      <motion.div
        className="absolute right-6 w-1 h-20 rounded-full"
        style={{
          y: useTransform(scrollYProgress, [0, 1], ['50vh', '200vh']),
          opacity: useTransform(scrollYProgress, [0, 0.1, 0.8, 1], [0, 0.4, 0.4, 0]),
          background: 'linear-gradient(180deg, hsl(172 100% 39% / 0.5), hsl(205 100% 35% / 0.5), transparent)',
        }}
      />

      {/* Brand circle with glow */}
      <motion.div
        className="absolute left-16 w-8 h-8 rounded-full"
        style={{
          y: useTransform(scrollYProgress, [0, 1], ['60vh', '350vh']),
          scale: useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.6]),
          opacity: useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 0.3, 0.3, 0]),
          border: '1px solid hsl(172 100% 39% / 0.25)',
          boxShadow: '0 0 30px hsl(172 100% 39% / 0.1)',
        }}
      />

      {/* Rotating diamond */}
      <motion.div
        className="absolute right-24 w-4 h-4"
        style={{
          y: useTransform(scrollYProgress, [0, 1], ['40vh', '300vh']),
          rotate: useTransform(scrollYProgress, [0, 1], [45, 225]),
          opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 0.4, 0.4, 0]),
          background: 'linear-gradient(135deg, hsl(205 100% 35% / 0.2), hsl(172 100% 39% / 0.2))',
        }}
      />

      {/* Micro dots trail */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute left-4 w-1 h-1 rounded-full"
          style={{
            y: useTransform(scrollYProgress, [0, 1], [`${80 + i * 30}vh`, `${280 + i * 30}vh`]),
            opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 0.3 - i * 0.05, 0.3 - i * 0.05, 0]),
            background: 'hsl(172 100% 39% / 0.5)',
          }}
        />
      ))}
    </div>
  );
};

export default ServiceScrollElements;
