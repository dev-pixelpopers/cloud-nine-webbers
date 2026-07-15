"use client";

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface AnimatedParagraphProps {
  children: string;
  className?: string;
  delay?: number;
}

/**
 * Animates paragraph text line-by-line with staggered reveals
 * Splits text by sentences for natural reading flow
 */
export const AnimatedParagraph = ({ children, className = '', delay = 0 }: AnimatedParagraphProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  // Split into sentences for natural reading
  const sentences = children.split(/(?<=[.!?])\s+/).filter(Boolean);

  return (
    <p ref={ref} className={className}>
      {sentences.map((sentence, index) => (
        <span key={index} className="inline">
          <motion.span
            className="inline"
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{
              duration: 0.6,
              delay: delay + index * 0.15,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            {sentence}
          </motion.span>
          {index < sentences.length - 1 && ' '}
        </span>
      ))}
    </p>
  );
};

interface AnimatedLinesProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}

/**
 * Animates multiple lines of text with staggered vertical reveals
 */
export const AnimatedLines = ({ lines, className = '', lineClassName = '', delay = 0 }: AnimatedLinesProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className={className}>
      {lines.map((line, index) => (
        <div key={index} className="overflow-hidden">
          <motion.div
            className={lineClassName}
            initial={{ y: '100%', opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{
              duration: 0.6,
              delay: delay + index * 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            {line}
          </motion.div>
        </div>
      ))}
    </div>
  );
};
