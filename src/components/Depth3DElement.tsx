"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useEffect } from 'react';

/**
 * Hero bubble that expands and fades out during scroll transition
 * Clean, self-contained effect - no z-index dependencies
 */
export const Depth3DElement = () => {
  const { scrollYProgress } = useScroll();
  
  // Mouse position for parallax in hero
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  const springConfig = { stiffness: 50, damping: 20, mass: 1 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // === BUBBLE ANIMATION TIMELINE ===
  // Bubble fades out BEFORE user reaches second section
  // 0.00 - 0.03: Bubble in hero (right side, full opacity)
  // 0.03 - 0.06: Moving to center + expanding + fading
  // 0.06 - 0.08: Completely faded out
  // 0.08+: Gone (services section visible)
  
  // Position: right side → center
  const bubbleX = useTransform(
    scrollYProgress, 
    [0, 0.04, 0.07], 
    ['70vw', '50vw', '50vw']
  );
  const bubbleY = useTransform(
    scrollYProgress, 
    [0, 0.04, 0.07], 
    ['40vh', '50vh', '50vh']
  );
  
  // Scale: grows while fading - ends before hitting edges
  const bubbleScale = useTransform(
    scrollYProgress, 
    [0, 0.03, 0.05, 0.07], 
    [1, 1.5, 3, 5]
  );
  
  // Opacity: fades out completely before services section is visible
  const bubbleOpacity = useTransform(
    scrollYProgress, 
    [0, 0.02, 0.04, 0.06, 0.07], 
    [0.9, 0.85, 0.5, 0.15, 0]
  );

  // Mouse influence fades as scroll begins
  const mouseInfluence = useTransform(scrollYProgress, [0, 0.03], [1, 0]);

  // Secondary bubbles fade out very quickly
  const secondaryOpacity = useTransform(
    scrollYProgress, 
    [0, 0.02, 0.04], 
    [0.65, 0.25, 0]
  );

  return (
    <motion.div 
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ 
        perspective: '1200px',
        // Container fades out completely before services section
        opacity: useTransform(scrollYProgress, [0, 0.06, 0.08], [1, 0.5, 0]),
      }}
    >
      
      {/* PRIMARY: Main expanding bubble */}
      <motion.div
        className="absolute"
        style={{
          left: bubbleX,
          top: bubbleY,
          x: '-50%',
          y: '-50%',
          scale: bubbleScale,
          opacity: bubbleOpacity,
          transformStyle: 'preserve-3d',
        }}
      >
        <motion.div 
          className="w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full relative"
          style={{
            x: useTransform(smoothMouseX, (v) => (v - 0.5) * 40 * mouseInfluence.get()),
            y: useTransform(smoothMouseY, (v) => (v - 0.5) * 25 * mouseInfluence.get()),
            rotateX: useTransform(smoothMouseY, (v) => (v - 0.5) * -15 * mouseInfluence.get()),
            rotateY: useTransform(smoothMouseX, (v) => (v - 0.5) * 15 * mouseInfluence.get()),
            background: `
              radial-gradient(
                ellipse 65% 55% at 38% 32%,
                hsl(0 0% 100%) 0%,
                hsl(210 35% 97%) 15%,
                hsl(200 45% 93%) 35%,
                hsl(205 55% 86%) 55%,
                hsl(210 50% 80%) 75%,
                hsl(205 45% 75%) 100%
              )
            `,
            boxShadow: `
              inset -35px -35px 70px hsl(205 30% 88% / 0.75),
              inset 25px 25px 50px hsl(0 0% 100% / 0.85),
              0 50px 100px -25px hsl(210 35% 65% / 0.3)
            `,
          }}
        >
          {/* Primary highlight */}
          <div 
            className="absolute top-[10%] left-[15%] w-[45%] h-[30%] rounded-full"
            style={{
              background: 'radial-gradient(ellipse at center, hsl(0 0% 100% / 0.8), transparent 65%)',
              filter: 'blur(12px)',
            }}
          />
          {/* Edge highlight */}
          <div 
            className="absolute bottom-[20%] right-[12%] w-[18%] h-[12%] rounded-full"
            style={{
              background: 'radial-gradient(ellipse at center, hsl(0 0% 100% / 0.35), transparent 70%)',
              filter: 'blur(8px)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* SECONDARY: Accent bubble - lower right */}
      <motion.div
        className="absolute"
        style={{
          right: '8vw',
          top: '65vh',
          opacity: secondaryOpacity,
        }}
      >
        <motion.div 
          className="w-[90px] h-[90px] md:w-[130px] md:h-[130px] rounded-full"
          animate={{
            y: [0, -20, 0, 12, 0],
            x: [0, 8, 0, -6, 0],
            scale: [1, 1.04, 1, 0.96, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background: `
              radial-gradient(
                ellipse 60% 50% at 35% 30%,
                hsl(0 0% 100%) 0%,
                hsl(200 40% 94%) 40%,
                hsl(205 50% 85%) 100%
              )
            `,
            boxShadow: `
              inset -12px -12px 28px hsl(205 28% 87% / 0.65),
              inset 9px 9px 22px hsl(0 0% 100% / 0.8),
              0 22px 45px -12px hsl(210 30% 68% / 0.22)
            `,
          }}
        />
      </motion.div>

      {/* TERTIARY: Small bubble - upper left */}
      <motion.div
        className="absolute"
        style={{
          left: '6vw',
          top: '22vh',
          opacity: secondaryOpacity,
        }}
      >
        <motion.div 
          className="w-[55px] h-[55px] md:w-[80px] md:h-[80px] rounded-full"
          animate={{
            y: [0, -18, 0, 10, 0],
            x: [0, 6, 0, -5, 0],
            scale: [1, 1.06, 1, 0.94, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.4,
          }}
          style={{
            background: `
              radial-gradient(
                ellipse 55% 45% at 35% 35%,
                hsl(0 0% 100%) 0%,
                hsl(175 35% 93%) 40%,
                hsl(205 42% 86%) 100%
              )
            `,
            boxShadow: `
              inset -7px -7px 18px hsl(205 25% 87% / 0.55),
              inset 5px 5px 14px hsl(0 0% 100% / 0.75),
              0 14px 30px -10px hsl(210 28% 68% / 0.2)
            `,
          }}
        />
      </motion.div>

      {/* Micro bubbles */}
      {[
        { left: '82vw', top: '25vh', size: 28 },
        { left: '4vw', top: '52vh', size: 22 },
        { left: '88vw', top: '48vh', size: 18 },
      ].map((bubble, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: bubble.left,
            top: bubble.top,
            opacity: secondaryOpacity,
            background: `
              radial-gradient(
                ellipse 55% 45% at 35% 35%,
                hsl(0 0% 100%) 0%,
                hsl(200 45% 94%) 50%,
                hsl(205 40% 87%) 100%
              )
            `,
            boxShadow: `
              inset -3px -3px 9px hsl(205 25% 86% / 0.5),
              inset 2px 2px 7px hsl(0 0% 100% / 0.7),
              0 6px 14px hsl(210 30% 68% / 0.18)
            `,
          }}
          animate={{
            y: [0, -12 - i * 3, 0],
            x: [0, (i % 2 === 0 ? 6 : -6), 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}
    </motion.div>
  );
};
