"use client";

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface AnimatedHeadingProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  delay?: number;
  splitBy?: 'word' | 'line' | 'character';
  gradient?: boolean;
}

/**
 * Premium text animation component with split-line/word transitions
 * Smooth vertical movement with staggered timing for editorial feel
 */
export const AnimatedHeading = ({ 
  children, 
  className = '', 
  as: Component = 'h2',
  delay = 0,
  splitBy = 'word',
  gradient = false,
}: AnimatedHeadingProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const words = children.split(' ');
  const lines = children.split('\n');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: splitBy === 'character' ? 0.02 : splitBy === 'word' ? 0.08 : 0.12,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      y: 40,
      opacity: 0,
      rotateX: -15,
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  };

  if (splitBy === 'line') {
    return (
      <Component ref={ref} className={className}>
        <motion.span
          className="block"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="block overflow-hidden">
              <motion.span
                className="block"
                variants={itemVariants}
                style={{ transformOrigin: 'bottom' }}
              >
                {line}
                {gradient && lineIndex === lines.length - 1 && (
                  <span className="brand-gradient-text">.</span>
                )}
              </motion.span>
            </span>
          ))}
        </motion.span>
      </Component>
    );
  }

  return (
    <Component ref={ref} className={className}>
      <motion.span
        className="inline"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {words.map((word, index) => (
          <span key={index} className="inline-block overflow-hidden mr-[0.25em]">
            <motion.span
              className="inline-block"
              variants={itemVariants}
              style={{ transformOrigin: 'bottom' }}
            >
              {word}
            </motion.span>
          </span>
        ))}
        {gradient && (
          <span className="inline-block overflow-hidden">
            <motion.span
              className="inline-block brand-gradient-text"
              variants={itemVariants}
            >
              .
            </motion.span>
          </span>
        )}
      </motion.span>
    </Component>
  );
};

interface AnimatedLabelProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Animated label/eyebrow text with subtle reveal
 */
export const AnimatedLabel = ({ children, className = '', delay = 0 }: AnimatedLabelProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 10, clipPath: 'inset(0 100% 0 0)' }}
      animate={isInView ? { 
        opacity: 1, 
        y: 0, 
        clipPath: 'inset(0 0% 0 0)',
      } : {}}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      {children}
    </motion.span>
  );
};

interface RevealLineProps {
  delay?: number;
  className?: string;
}

/**
 * Animated brand gradient line that reveals on scroll
 */
export const RevealLine = ({ delay = 0, className = '' }: RevealLineProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className={`h-px brand-gradient ${className}`}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
      transition={{ 
        duration: 1.2, 
        delay,
        ease: [0.23, 1, 0.32, 1],
      }}
      style={{ transformOrigin: 'left' }}
    />
  );
};

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}

/**
 * Container that staggers children animations
 */
export const StaggerContainer = ({ 
  children, 
  className = '', 
  delay = 0,
  staggerDelay = 0.1,
}: StaggerContainerProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

export const staggerItemVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.23, 1, 0.32, 1] as const,
    },
  },
};
