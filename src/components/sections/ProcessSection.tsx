"use client";

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Search, PenTool, Code, Rocket, LineChart } from 'lucide-react';
import { AnimatedParagraph } from '../AnimatedParagraph';

const steps = [
  {
    id: '01',
    icon: Search,
    title: 'Discovery',
    duration: '1-2 weeks',
    description: 'We start by understanding your business, not just your requirements. What problem are you solving? Who are your users? What does success look like?',
    details: 'The output is a clear roadmap with milestones, timelines, and success metrics.',
    deliverables: ['Project Brief', 'Technical Requirements', 'Timeline'],
  },
  {
    id: '02',
    icon: PenTool,
    title: 'Design',
    duration: '2-4 weeks',
    description: 'Design isn\'t decoration — it\'s problem-solving. We create interfaces that are intuitive, accessible, and aligned with your brand.',
    details: 'You\'ll see exactly what you\'re getting before we write a line of code.',
    deliverables: ['Wireframes', 'UI Design', 'Prototype'],
  },
  {
    id: '03',
    icon: Code,
    title: 'Develop',
    duration: '6-12 weeks',
    description: 'This is where your product comes to life. We build in sprints, with regular demos so you can see progress in real-time.',
    details: 'Clean code, thorough testing, and continuous integration throughout.',
    deliverables: ['Working Software', 'Documentation', 'Repository'],
  },
  {
    id: '04',
    icon: Rocket,
    title: 'Launch',
    duration: '1-2 weeks',
    description: 'We ensure your product is production-ready with comprehensive testing and zero-downtime deployment.',
    details: 'Performance optimization, security audits, and monitoring setup included.',
    deliverables: ['Production Deploy', 'Monitoring', 'Support'],
  },
  {
    id: '05',
    icon: LineChart,
    title: 'Growth',
    duration: 'Ongoing',
    description: 'After launch, we help you iterate based on real user data. Analytics, A/B testing, and continuous improvement.',
    details: 'Most of our clients stay with us for years as their products evolve.',
    deliverables: ['Analytics', 'Updates', 'Optimization'],
  },
];

const ProcessStep = ({ step, index, isLast, totalSteps }: { 
  step: typeof steps[0]; 
  index: number; 
  isLast: boolean;
  totalSteps: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      className="relative"
    >
      <div className="grid grid-cols-12 gap-4 items-start">
        {/* Left column - number and connector */}
        <div className="col-span-1 relative flex flex-col items-center">
          {/* Step circle */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 + 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="w-10 h-10 rounded-full brand-gradient flex items-center justify-center text-white font-bold text-xs z-10 relative"
          >
            {step.id}
            {/* Pulse ring */}
            <motion.div
              className="absolute inset-0 rounded-full brand-gradient"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={isInView ? { scale: 1.5, opacity: 0 } : { scale: 1, opacity: 0.5 }}
              transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
            />
          </motion.div>
          
          {/* Connecting line */}
          {!isLast && (
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="w-px flex-1 mt-2 origin-top"
              style={{
                background: 'linear-gradient(180deg, hsl(var(--brand-teal)), hsl(var(--brand-blue)))',
                minHeight: '60px',
              }}
            />
          )}
        </div>

        {/* Content column */}
        <div className={`col-span-11 ${!isLast ? 'pb-8' : ''}`}>
          {/* Header row */}
          <div className="flex items-center gap-3 mb-2">
            <step.icon className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              {step.duration}
            </span>
            {/* Progress indicator */}
            <div className="hidden md:flex items-center gap-1 ml-auto">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-6 h-0.5 ${i <= index ? 'brand-gradient' : 'bg-border'}`}
                  initial={{ scaleX: 0 }}
                  animate={isInView && i <= index ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
                  style={{ originX: 0 }}
                />
              ))}
            </div>
          </div>
          
          {/* Title */}
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
            {step.title}
          </h3>
          
          {/* Description */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7">
              <AnimatedParagraph className="text-muted-foreground leading-relaxed" delay={index * 0.1}>
                {step.description}
              </AnimatedParagraph>
              <p className="text-sm text-muted-foreground/70 mt-1">
                {step.details}
              </p>
            </div>
            
            {/* Deliverables */}
            <div className="md:col-span-5 flex flex-wrap gap-2 md:justify-end items-start">
              {step.deliverables.map((d, i) => (
                <motion.span 
                  key={d} 
                  className="px-3 py-1 text-xs font-mono bg-secondary border border-border"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.3, delay: index * 0.1 + 0.3 + i * 0.05 }}
                >
                  {d}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal connector line (blueprint style) */}
      {!isLast && (
        <motion.div
          className="absolute left-[calc(8.33%+20px)] right-0 h-px opacity-20 hidden lg:block"
          style={{ 
            top: '50%',
            background: 'repeating-linear-gradient(90deg, hsl(var(--brand-teal)) 0, hsl(var(--brand-teal)) 4px, transparent 4px, transparent 8px)',
          }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.4 }}
        />
      )}
    </motion.div>
  );
};

export const ProcessSection = () => {
  const headerRef = useRef(null);
  const sectionRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-80px' });
  
  // Scroll progress for decorative elements
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });
  
  const gridOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.5, 0.5, 0]);
  const diagonalX = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  return (
    <section id="process" className="py-16 bg-white relative overflow-hidden" ref={sectionRef}>
      <div className="divider-bold mb-10" />

      {/* Blueprint grid overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: gridOpacity }}
      >
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--brand-teal) / 0.03) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--brand-teal) / 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </motion.div>

      {/* Diagonal accent line */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none hidden lg:block"
        style={{ x: diagonalX }}
      >
        <div 
          className="absolute top-[10%] -left-[10%] w-[120%] h-px opacity-10 rotate-[15deg]"
          style={{
            background: 'linear-gradient(90deg, transparent, hsl(var(--brand-teal)), hsl(var(--brand-blue)), transparent)',
          }}
        />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5">
            <motion.span 
              className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block"
              initial={{ opacity: 0 }}
              animate={isHeaderInView ? { opacity: 1 } : { opacity: 0 }}
            >
              [03 — Process]
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold tracking-tighter"
            >
              How we work<span className="brand-gradient-text">.</span>
            </motion.h2>
          </div>
          <motion.div 
            className="lg:col-span-6 lg:col-start-7 flex items-end"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed">
              A proven methodology refined over 8 years and 150+ projects. 
              Transparent, predictable, and designed for success.
            </p>
          </motion.div>
        </div>

        {/* Timeline with connecting geometry */}
        <div className="relative">
          {/* Background connector path */}
          <div className="absolute left-[calc(4.16%+20px)] top-0 bottom-0 w-px bg-border opacity-30" />
          
          {steps.map((step, index) => (
            <ProcessStep 
              key={step.id} 
              step={step} 
              index={index} 
              isLast={index === steps.length - 1}
              totalSteps={steps.length}
            />
          ))}
        </div>

        {/* Bottom summary bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 pt-6 border-t border-border grid grid-cols-3 gap-4"
        >
          {[
            { label: 'Avg. Timeline', value: '12-16 weeks' },
            { label: 'Communication', value: 'Weekly demos' },
            { label: 'Methodology', value: 'Agile sprints' },
          ].map((item, i) => (
            <div key={item.label} className="text-center">
              <div className="text-lg font-bold tracking-tight">{item.value}</div>
              <div className="text-xs text-muted-foreground font-mono">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
