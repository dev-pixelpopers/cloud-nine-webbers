"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';

// Premium word-by-word animation
const AnimatedWord = ({ children, delay }: { children: string; delay: number }) => (
  <span className="inline-block">
    <motion.span
      className="inline-block"
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      {children}
    </motion.span>
  </span>
);

// Line animation container
const AnimatedLine = ({ children, delay }: { children: React.ReactNode; delay: number }) => (
  <span className="block">
    <motion.span
      className="block"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      {children}
    </motion.span>
  </span>
);

export const HeroSection = () => {
  const sectionRef = useRef(null);
  
  // Scroll-based animations for hero elements
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });
  
  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const statsY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <section ref={sectionRef} className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-editorial opacity-40" />
      
      {/* Brand accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-px brand-gradient opacity-60" />

      <div className="container mx-auto px-6 pt-28 pb-16 relative z-10">
        {/* Top row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-between items-start mb-6"
        >
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
            Digital Product Studio
          </span>
          <span className="text-xs font-mono text-muted-foreground">
            © 2026
          </span>
        </motion.div>

        {/* Main headline - premium word animation with scroll parallax */}
        <motion.div 
          className="max-w-6xl"
          style={{ y: headlineY, opacity: headlineOpacity }}
        >
          <h1 className="display-xl font-bold tracking-tighter leading-[0.85]">
            <AnimatedLine delay={0.4}>
              <AnimatedWord delay={0.4}>We</AnimatedWord>{' '}
              <AnimatedWord delay={0.45}>build</AnimatedWord>
            </AnimatedLine>
            <AnimatedLine delay={0.55}>
              <AnimatedWord delay={0.55}>digital</AnimatedWord>{' '}
              <AnimatedWord delay={0.6}>products</AnimatedWord>
            </AnimatedLine>
            <AnimatedLine delay={0.7}>
              <AnimatedWord delay={0.7}>that</AnimatedWord>{' '}
              <AnimatedWord delay={0.75}>matter</AnimatedWord>
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.9, ease: [0.23, 1, 0.32, 1] }}
                className="brand-gradient-text"
              >.</motion.span>
            </AnimatedLine>
          </h1>
        </motion.div>

        {/* Bottom content row */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Description - expanded and more confident */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              From ambitious startups to global enterprises — we craft exceptional 
              software that drives growth and creates lasting value.
            </p>
            <p className="text-sm text-muted-foreground/70 leading-relaxed">
              Senior engineers. Thoughtful design. No templates, no shortcuts. 
              Just focused teams building products that work.
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-4 lg:col-start-9"
          >
            <a 
              href="#portfolio"
              className="group inline-flex items-center gap-4 text-lg font-medium"
            >
              <span className="kinetic-underline pb-1">View our work</span>
              <span className="w-11 h-11 rounded-full border border-foreground flex items-center justify-center group-hover:brand-gradient group-hover:border-transparent group-hover:text-white transition-all duration-300">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          </motion.div>
        </div>

        {/* Stats - with scroll parallax */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 pt-8 border-t border-border"
          style={{ y: statsY }}
        >
          <div className="grid grid-cols-4 gap-4">
            {[
              { value: '150+', label: 'Projects', sublabel: 'Delivered' },
              { value: '8yr', label: 'Experience', sublabel: 'Since 2018' },
              { value: '50+', label: 'Clients', sublabel: 'Worldwide' },
              { value: '99%', label: 'Satisfaction', sublabel: 'Client Rating' },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.3 + index * 0.08 }}
                className="group"
              >
                <div className="text-2xl md:text-3xl font-bold tracking-tighter group-hover:brand-gradient-text transition-all duration-300">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                  {stat.label}
                </div>
                <div className="text-[10px] text-muted-foreground/50">
                  {stat.sublabel}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.5 }}
        className="absolute bottom-6 left-6"
      >
        <a href="#services" className="flex items-center gap-2 text-xs font-mono text-muted-foreground group">
          <ArrowDownRight className="w-4 h-4 animate-bounce" />
          <span className="uppercase tracking-wider group-hover:text-foreground transition-colors">Scroll</span>
        </a>
      </motion.div>
    </section>
  );
};
