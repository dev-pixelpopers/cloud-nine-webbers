"use client";

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedParagraph, AnimatedLines } from '../AnimatedParagraph';

const values = [
  {
    num: '01',
    title: 'Quality obsessed',
    text: 'Every line of code, every pixel — crafted with intention.',
    detail: 'We don\'t cut corners. Our code is reviewed, tested, and documented.',
  },
  {
    num: '02',
    title: 'Fast & thoughtful',
    text: 'Speed without sacrifice. Agile delivery, enterprise quality.',
    detail: 'Weekly demos, transparent timelines, and no surprises.',
  },
  {
    num: '03',
    title: 'Partners, not vendors',
    text: 'Your success is ours. We become an extension of your team.',
    detail: 'Direct communication with engineers. No account managers in between.',
  },
  {
    num: '04',
    title: 'Built to scale',
    text: 'Architecture that grows with you and adapts to change.',
    detail: 'From startup to enterprise — we build systems that evolve.',
  },
];

const metrics = [
  { value: '150+', label: 'Projects Delivered', sublabel: 'Since 2018' },
  { value: '8', label: 'Years', sublabel: 'Building Software' },
  { value: '100%', label: 'On-time Delivery', sublabel: 'Track Record' },
  { value: '5.0', label: 'Client Rating', sublabel: 'Clutch & Google' },
];

export const WhyUsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-20 bg-secondary/40 relative">
      <div className="container mx-auto px-6" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
            [02 — Why Cloud9]
          </span>
        </motion.div>

        {/* Main grid - compact and dense */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left column - headline */}
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              We're the team you wish you had in-house<span className="brand-gradient-text">.</span>
            </motion.h2>
            
            <AnimatedParagraph
              className="text-muted-foreground leading-relaxed mb-4"
              delay={0.2}
            >
              Since 2018, we've been building software that matters for companies who demand excellence. Not agencies that churn out templates — we're engineers who understand business.
            </AnimatedParagraph>

            <AnimatedParagraph
              className="text-muted-foreground leading-relaxed mb-8"
              delay={0.35}
            >
              When you work with Cloud9, you get senior developers from day one. No handoffs to junior teams, no communication through layers of project managers. Direct access to the people writing your code.
            </AnimatedParagraph>

            {/* Metrics - inline, compact */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-4 gap-4 pt-6 border-t border-border"
            >
              {metrics.map((metric, i) => (
                <motion.div 
                  key={metric.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                >
                  <div className="text-xl font-bold tracking-tighter">{metric.value}</div>
                  <div className="text-xs text-muted-foreground font-mono">{metric.label}</div>
                  <div className="text-[10px] text-muted-foreground/60">{metric.sublabel}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right column - values grid */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
              {values.map((value, index) => (
                <motion.div
                  key={value.num}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                  className="bg-white p-6 relative group"
                >
                  {/* Number */}
                  <span className="text-xs font-mono text-muted-foreground block mb-3">
                    {value.num}
                  </span>
                  
                  {/* Title */}
                  <h3 className="text-lg font-semibold tracking-tight mb-2">
                    {value.title}
                  </h3>
                  
                  {/* Text */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    {value.text}
                  </p>

                  {/* Detail */}
                  <p className="text-xs text-muted-foreground/70 leading-relaxed">
                    {value.detail}
                  </p>

                  {/* Hover accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 brand-gradient scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </motion.div>
              ))}
            </div>

            {/* Additional context */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-6 p-6 border border-border bg-white"
            >
              <AnimatedLines
                lines={[
                  'We believe software development should be transparent.',
                  'You\'ll know exactly what we\'re building, why, and when it ships.',
                  'No black boxes. No surprises. Just great work, delivered on time.',
                ]}
                lineClassName="text-sm text-muted-foreground leading-relaxed"
                delay={0.8}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
