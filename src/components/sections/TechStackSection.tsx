"use client";

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const technologies = [
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
  { name: 'TensorFlow', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
];

export const TechStackSection = () => {
  const ref = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  // Scroll-based parallax for marquee
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });
  
  const marqueeX = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section className="py-16 bg-white relative overflow-hidden" ref={sectionRef}>
      {/* Header */}
      <div className="container mx-auto px-6 mb-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4"
        >
          <div className="lg:col-span-4">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-2">
              [06 — Tech Stack]
            </span>
            <h3 className="text-xl font-bold tracking-tight">
              Modern tools for modern products<span className="brand-gradient-text">.</span>
            </h3>
          </div>
          <motion.p 
            className="lg:col-span-6 lg:col-start-7 text-sm text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: 0.2 }}
          >
            We choose technologies based on your project's needs, not trends. 
            Battle-tested frameworks and tools that ensure reliability, 
            maintainability, and developer productivity for years to come.
          </motion.p>
        </motion.div>
      </div>

      {/* Marquee with scroll-based movement */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
        
        <div className="overflow-hidden py-6 border-y border-border">
          <motion.div className="marquee" style={{ x: marqueeX }}>
            {[...technologies, ...technologies].map((tech, i) => (
              <div key={i} className="flex items-center gap-3 px-8 group">
                <img src={tech.logo} alt={tech.name} className="w-8 h-8 opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="text-lg font-bold tracking-tight text-foreground/20 group-hover:brand-gradient-text transition-all duration-300 whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
