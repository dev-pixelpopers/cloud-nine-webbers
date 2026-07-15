"use client";

import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef, ReactNode, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServiceHero3DElement } from '@/components/ServiceHero3DElement';
import { ServiceScrollElements } from '@/components/ServiceScrollElements';
import { AnimatedHeading, AnimatedLabel, RevealLine, StaggerContainer, staggerItemVariants } from '@/components/AnimatedHeading';
import { useCTA } from '@/context/CTAContext';

export type ServiceType = 'web-development' | 'mobile-apps' | 'ui-ux-design' | 'saas-products' | 'cloud-devops' | 'ai-integration';

interface ServiceFeature {
  title: string;
  description: string;
}

interface ServiceProcess {
  step: string;
  title: string;
  description: string;
}

interface RelatedService {
  id: string;
  title: string;
  tagline: string;
  href: string;
}

interface WhyChooseItem {
  title: string;
  detail: string;
  icon: 'star' | 'lightning' | 'heart' | 'grid' | 'shield' | 'rocket' | 'code' | 'cloud';
}

interface ServicePageLayoutProps {
  serviceNumber: string;
  serviceType: ServiceType;
  title: string;
  tagline: string;
  description: string;
  approach: string;
  technologies: string[];
  features: ServiceFeature[];
  process: ServiceProcess[];
  benefits: string[];
  whyChooseUs: WhyChooseItem[];
  whyChooseHeadline?: string;
  whyChooseDescription?: string;
  relatedServices: RelatedService[];
  heroImage?: string;
  children?: ReactNode;
}

// Premium feature card with brand hover effects
const FeatureCard = ({ feature, index }: { feature: ServiceFeature; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: -5 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.12,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="group relative"
      style={{ perspective: '1000px' }}
    >
      {/* Card with asymmetric design */}
      <div className="relative bg-white border border-border overflow-hidden transition-all duration-700 ease-aggressive group-hover:border-transparent">
        {/* Brand gradient line - expands on hover */}
        <motion.div 
          className="absolute top-0 left-0 h-[2px] brand-gradient"
          initial={{ width: '0%' }}
          whileHover={{ width: '100%' }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        />
        
        {/* Hover background */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/5 to-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Content */}
        <div className="relative p-8 md:p-10">
          {/* Number with brand accent */}
          <div className="flex items-start justify-between mb-8">
            <span className="text-5xl md:text-6xl font-bold tracking-tighter text-muted-foreground/10 group-hover:text-brand-teal/20 transition-colors duration-500">
              {String(index + 1).padStart(2, '0')}
            </span>
            <motion.div 
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500"
              whileHover={{ scale: 1.1 }}
            >
              <ArrowUpRight className="w-4 h-4 text-brand-teal" />
            </motion.div>
          </div>
          
          <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-4 group-hover:translate-x-2 transition-transform duration-500">
            {feature.title}
          </h3>
          
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed group-hover:text-foreground/70 transition-colors duration-500">
            {feature.description}
          </p>
        </div>

        {/* Bottom accent */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-teal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
};

// Process step with editorial design
const ProcessStep = ({ step, index, total }: { step: ServiceProcess; index: number; total: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      {/* Connecting line */}
      {index < total - 1 && (
        <div className="absolute left-[1.25rem] top-16 bottom-0 w-px bg-gradient-to-b from-brand-teal/30 via-brand-blue/20 to-transparent" />
      )}
      
      <div className="grid grid-cols-12 gap-6 py-10 relative">
        {/* Step indicator */}
        <div className="col-span-12 md:col-span-1 relative">
          <motion.div 
            className="w-10 h-10 rounded-full border-2 border-brand-teal/30 flex items-center justify-center bg-white relative z-10 group-hover:border-brand-teal group-hover:bg-brand-teal/5 transition-all duration-500"
            whileHover={{ scale: 1.1 }}
          >
            <span className="text-xs font-mono font-bold text-brand-teal">{step.step}</span>
          </motion.div>
        </div>
        
        {/* Title */}
        <div className="col-span-12 md:col-span-4">
          <motion.h3 
            className="text-2xl md:text-3xl font-bold tracking-tight"
            initial={{ x: 0 }}
            whileHover={{ x: 8 }}
            transition={{ duration: 0.3 }}
          >
            {step.title}
          </motion.h3>
        </div>
        
        {/* Description */}
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <p className="text-muted-foreground leading-relaxed text-lg">
            {step.description}
          </p>
          
          {/* Reveal line on hover */}
          <motion.div 
            className="h-px bg-gradient-to-r from-brand-teal/50 to-transparent mt-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: 'left' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

// Related service card with cinematic hover
const RelatedServiceCard = ({ service, index }: { service: RelatedService; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      <Link
        href={service.href}
        className="block group relative overflow-hidden"
      >
        {/* Background with gradient reveal */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/5 to-brand-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        {/* Border animation */}
        <div className="absolute inset-0 border border-border group-hover:border-brand-teal/30 transition-colors duration-500" />
        
        {/* Top line */}
        <motion.div 
          className="absolute top-0 left-0 right-0 h-[2px] brand-gradient"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformOrigin: 'left' }}
        />
        
        <div className="relative p-8 md:p-10">
          {/* Number */}
          <motion.span 
            className="text-xs font-mono text-muted-foreground block mb-6 group-hover:text-brand-teal transition-colors duration-500"
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
          >
            {service.id}
          </motion.span>
          
          {/* Title with movement */}
          <motion.h3 
            className="text-2xl md:text-3xl font-bold tracking-tight mb-3"
            initial={{ x: 0, opacity: 1 }}
            whileHover={{ x: 8 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >
            {service.title}
          </motion.h3>
          
          {/* Tagline with fade */}
          <p className="text-muted-foreground mb-8 group-hover:text-foreground/60 transition-colors duration-500">
            {service.tagline}
          </p>
          
          {/* CTA with arrow */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium relative">
              <span className="relative z-10">Explore Service</span>
              <motion.span 
                className="absolute bottom-0 left-0 right-0 h-[1px] brand-gradient"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
                style={{ transformOrigin: 'left' }}
              />
            </span>
            <motion.div
              initial={{ x: 0, opacity: 0.5 }}
              whileHover={{ x: 4, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// Icon components for flip cards
const flipCardIcons: Record<WhyChooseItem['icon'], React.ReactNode> = {
  star: (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  ),
  lightning: (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
    </svg>
  ),
  heart: (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16.5 3C19.538 3 22 5.5 22 9c0 7-7.5 11-10 12.5C9.5 20 2 16 2 9c0-3.5 2.5-6 5.5-6C9.36 3 11 4 12 5c1-1 2.64-2 4.5-2z" />
    </svg>
  ),
  grid: (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
    </svg>
  ),
  shield: (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  rocket: (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C12 2 7 4 7 12c0 3.1.8 5.6 1.7 7.3L6 22l3-2.5c.9.4 1.9.5 3 .5s2.1-.1 3-.5l3 2.5-2.7-2.7C17.2 17.6 18 15.1 18 12c0-8-5-10-6-10zm0 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
    </svg>
  ),
  code: (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
    </svg>
  ),
  cloud: (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
    </svg>
  ),
};

export const ServicePageLayout = ({
  serviceNumber,
  serviceType,
  title,
  tagline,
  description,
  approach,
  technologies,
  features,
  process,
  benefits,
  whyChooseUs,
  whyChooseHeadline,
  whyChooseDescription,
  relatedServices,
}: ServicePageLayoutProps) => {
  const heroRef = useRef(null);
  const { openPopup } = useCTA();
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <div className="min-h-screen bg-white text-foreground overflow-x-hidden">
      {/* 3D Elements */}
      <ServiceHero3DElement serviceType={serviceType} />
      <ServiceScrollElements serviceNumber={serviceNumber} />
      
      <Navbar />
      
      {/* HERO SECTION - Cinematic */}
      <section ref={heroRef} className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
        {/* Editorial grid */}
        <div className="absolute inset-0 grid-editorial opacity-30" />
        
        {/* Brand accent lines */}
        <div className="absolute top-0 left-0 right-0 h-px brand-gradient opacity-40" />
        <motion.div 
          className="absolute top-20 left-0 w-px h-40 bg-gradient-to-b from-brand-teal/40 to-transparent"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformOrigin: 'top' }}
        />
        <motion.div 
          className="absolute top-32 right-0 w-px h-32 bg-gradient-to-b from-brand-blue/30 to-transparent"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformOrigin: 'top' }}
        />

        <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="mb-12"
          >
            <Link 
              href="/#services" 
              className="inline-flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              <motion.span 
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-brand-teal group-hover:bg-brand-teal/5 transition-all duration-300"
                whileHover={{ x: -4 }}
              >
                <ArrowLeft className="w-3 h-3" />
              </motion.span>
              <span className="font-mono uppercase tracking-wider">Back to Services</span>
            </Link>
          </motion.div>

          <motion.div style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}>
            {/* Service number - Large editorial */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="mb-6 flex items-center gap-4"
            >
              <span className="text-7xl md:text-9xl font-bold tracking-tighter text-muted-foreground/10">
                {serviceNumber}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-brand-teal/30 to-transparent" />
            </motion.div>

            {/* Title - Split animation */}
            <div className="max-w-5xl">
              <AnimatedHeading 
                as="h1" 
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9]"
                delay={0.5}
                gradient
              >
                {title}
              </AnimatedHeading>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed mt-10"
            >
              {tagline}
            </motion.p>
          </motion.div>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1, ease: [0.23, 1, 0.32, 1] }}
            className="mt-14 flex flex-wrap gap-5"
          >
            <motion.button
              onClick={openPopup}
              className="group relative overflow-hidden px-10 py-5 bg-foreground text-background font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center gap-3">
                Start a Project
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <motion.div 
                className="absolute inset-0 brand-gradient"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              />
            </motion.button>
            
            <motion.a
              href="#process"
              className="group inline-flex items-center gap-3 px-10 py-5 border border-border font-medium hover:border-brand-teal transition-colors duration-300"
              whileHover={{ x: 4 }}
            >
              See Our Process
              <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </motion.a>
          </motion.div>

          {/* Technologies - Floating tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-20 pt-10 border-t border-border/50"
          >
            <AnimatedLabel className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-6 block">
              Technologies & Tools
            </AnimatedLabel>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, y: 15, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 1.3 + index * 0.04,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  whileHover={{ 
                    y: -3, 
                    backgroundColor: 'hsl(172 100% 39% / 0.1)',
                    borderColor: 'hsl(172 100% 39% / 0.3)',
                  }}
                  className="px-5 py-2.5 text-sm font-mono border border-border bg-white/50 backdrop-blur-sm cursor-default transition-colors duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* OVERVIEW SECTION - Editorial asymmetry */}
      <section className="py-32 bg-white relative overflow-hidden">
        {/* Brand accent */}
        <div className="absolute top-0 left-0 right-0">
          <RevealLine />
        </div>
        
        {/* Large background number */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[25rem] font-bold tracking-tighter text-muted-foreground/[0.02] select-none pointer-events-none">
          {serviceNumber}
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left - Label */}
            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <AnimatedLabel className="text-xs font-mono text-brand-teal uppercase tracking-widest mb-6 block">
                Overview
              </AnimatedLabel>
              
              <AnimatedHeading 
                as="h2" 
                className="text-4xl md:text-5xl font-bold tracking-tighter"
                delay={0.1}
                gradient
              >
                What we deliver
              </AnimatedHeading>
              
              {/* Vertical accent line */}
              <motion.div 
                className="w-px h-32 bg-gradient-to-b from-brand-teal/40 to-transparent mt-10 hidden lg:block"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                style={{ transformOrigin: 'top' }}
              />
            </div>
            
            {/* Right - Content */}
            <div className="lg:col-span-7 lg:col-start-6 space-y-8">
              <motion.p 
                className="text-xl md:text-2xl text-foreground leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              >
                {description}
              </motion.p>
              
              <motion.p 
                className="text-lg text-muted-foreground leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
              >
                {approach}
              </motion.p>
              
              <RevealLine delay={0.5} className="max-w-xs" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION - Premium grid */}
      <section className="py-32 relative overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-secondary/50 to-secondary/30" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 grid-editorial opacity-20" />

        <div className="container mx-auto px-6 relative">
          {/* Header */}
          <div className="max-w-3xl mb-20">
            <AnimatedLabel className="text-xs font-mono text-brand-teal uppercase tracking-widest mb-6 block">
              Capabilities
            </AnimatedLabel>
            
            <AnimatedHeading 
              as="h2" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter"
              delay={0.1}
              gradient
            >
              What's included
            </AnimatedHeading>
          </div>

          {/* Features grid - Asymmetric */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION - Timeline */}
      <section id="process" className="py-32 bg-white relative">
        <div className="absolute top-0 left-0 right-0">
          <RevealLine />
        </div>

        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="mb-20">
            <AnimatedLabel className="text-xs font-mono text-brand-teal uppercase tracking-widest mb-6 block">
              Our Approach
            </AnimatedLabel>
            
            <AnimatedHeading 
              as="h2" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter"
              delay={0.1}
              gradient
            >
              How we work
            </AnimatedHeading>
          </div>

          {/* Process steps */}
          <div className="relative">
            {process.map((step, index) => (
              <ProcessStep 
                key={step.step} 
                step={step} 
                index={index} 
                total={process.length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION - Flip Card Design */}
      <section className="py-20 bg-secondary/40 relative">
        <div className="divider-bold mb-12" />
        
        <div className="container mx-auto px-6">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              [02 — Why Cloud9]
            </span>
          </motion.div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left column - headline */}
            <div className="lg:col-span-5">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-6"
              >
                {whyChooseHeadline || `Why choose Cloud9 for ${title.toLowerCase()}`}<span className="brand-gradient-text">?</span>
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-muted-foreground leading-relaxed mb-8"
              >
                {whyChooseDescription || `We bring deep expertise and a proven track record in ${title.toLowerCase()}. Here's what sets us apart from the competition.`}
              </motion.p>

              {/* Metrics */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-4 gap-4 pt-6 border-t border-border"
              >
                {[
                  { value: '150+', label: 'Projects', sublabel: 'Delivered' },
                  { value: '8', label: 'Years', sublabel: 'Building' },
                  { value: '100%', label: 'On-time', sublabel: 'Delivery' },
                  { value: '5.0', label: 'Rating', sublabel: 'Clutch' },
                ].map((metric, i) => (
                  <motion.div 
                    key={metric.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                    className="group"
                  >
                    <div className="text-xl font-bold tracking-tighter group-hover:text-brand-teal transition-colors">{metric.value}</div>
                    <div className="text-xs text-muted-foreground font-mono">{metric.label}</div>
                    <div className="text-[10px] text-muted-foreground/60">{metric.sublabel}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right column - Flip cards grid */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {whyChooseUs.slice(0, 4).map((card, index) => {
                  const gradients = [
                    'from-brand-teal to-brand-teal/80',
                    'from-brand-blue to-brand-blue/80',
                    'from-brand-teal to-brand-blue',
                    'from-brand-blue to-brand-teal',
                  ];
                  const cardData = {
                    num: String(index + 1).padStart(2, '0'),
                    title: card.title,
                    icon: flipCardIcons[card.icon],
                    detail: card.detail,
                    gradient: gradients[index % 4],
                  };
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                      className="flip-card-container cursor-pointer"
                    >
                      <div className="flip-card-inner shadow-lg">
                        {/* Front of card */}
                        <div className="flip-card-front bg-white border border-border">
                          {/* Top gradient section */}
                          <div className={`h-[140px] bg-gradient-to-br ${cardData.gradient} flex flex-col items-center justify-center relative overflow-hidden`}>
                            {/* Decorative pattern */}
                            <div className="absolute inset-0 opacity-10">
                              <div className="absolute top-2 left-2 text-white/20 scale-150">{cardData.icon}</div>
                              <div className="absolute bottom-2 right-2 text-white/10 scale-75">{cardData.icon}</div>
                            </div>
                            
                            <div className="text-white mb-2">{cardData.icon}</div>
                            <h3 className="text-base font-bold text-white tracking-tight text-center px-4">
                              {cardData.title}
                            </h3>
                          </div>
                          
                          {/* Bottom section with clip path pointer */}
                          <div className="absolute top-[132px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[10px] border-t-brand-teal" />
                          
                          {/* Bottom section */}
                          <div className="h-[80px] flex flex-col items-center justify-center bg-white">
                            <span className="text-xs font-mono text-muted-foreground mb-1">{cardData.num}</span>
                            <span className="text-sm font-medium text-brand-teal flex items-center gap-1">
                              Hover me
                              <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                        
                        {/* Back of card */}
                        <div className="flip-card-back bg-foreground text-background border border-foreground">
                          <div className="h-full flex flex-col p-5">
                            {/* Number */}
                            <span className="text-xs font-mono text-brand-teal mb-2">{cardData.num}</span>
                            
                            {/* Title */}
                            <h4 className="text-lg font-bold mb-3 tracking-tight">{cardData.title}</h4>
                            
                            {/* Detail */}
                            <p className="text-sm text-background/70 leading-relaxed flex-1">
                              {cardData.detail}
                            </p>
                            
                            {/* CTA */}
                            <button 
                              onClick={(e) => { e.stopPropagation(); openPopup(); }}
                              className="mt-3 text-xs font-medium text-brand-teal hover:text-brand-blue transition-colors flex items-center gap-1"
                            >
                              Learn more
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Additional context */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="mt-6 p-6 border border-border bg-white"
              >
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We believe software development should be transparent. You'll know exactly what we're building, why, and when it ships. No black boxes. No surprises. Just great work, delivered on time.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION - Clean Centered Design */}
      <section className="py-32 md:py-40 bg-white relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, hsl(172 100% 39% / 0.05) 0%, transparent 70%)',
              filter: 'blur(80px)',
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, hsl(205 100% 35% / 0.04) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </div>

        {/* Large background question mark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <motion.span 
            className="text-[20rem] md:text-[30rem] lg:text-[40rem] font-bold tracking-tighter text-muted-foreground/[0.03] leading-none"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
          >
            ?
          </motion.span>
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-3">
                <span className="w-8 h-px bg-gradient-to-r from-transparent to-brand-teal/50" />
                <span className="text-xs font-mono text-brand-teal uppercase tracking-widest">Let's Build Together</span>
                <span className="w-8 h-px bg-gradient-to-l from-transparent to-brand-teal/50" />
              </span>
            </motion.div>

            {/* Heading */}
            <AnimatedHeading 
              as="h2" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1.1] mb-8"
              delay={0.1}
            >
              {`Ready to start your ${title.toLowerCase()} project`}
            </AnimatedHeading>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
            >
              Let's discuss your project requirements and create something extraordinary together.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.button
                onClick={openPopup}
                className="group relative overflow-hidden px-10 py-5 bg-foreground text-background font-medium"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Get a Free Consultation
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <motion.div 
                  className="absolute inset-0 brand-gradient"
                  initial={{ y: '100%' }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                />
              </motion.button>

              <motion.a
                href="#process"
                className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-border font-medium hover:border-brand-teal transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
              >
                View Our Process
                <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </motion.a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div 
              className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full brand-gradient" />
                <span>Free consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full brand-gradient" />
                <span>No obligations</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full brand-gradient" />
                <span>24hr response</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES - Premium cards */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-secondary/30 to-secondary/50" />

        <div className="container mx-auto px-6 relative">
          <div className="mb-16">
            <AnimatedLabel className="text-xs font-mono text-brand-teal uppercase tracking-widest mb-6 block">
              Explore More
            </AnimatedLabel>
            
            <AnimatedHeading 
              as="h2" 
              className="text-4xl md:text-5xl font-bold tracking-tighter"
              delay={0.1}
              gradient
            >
              Related services
            </AnimatedHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {relatedServices.map((service, index) => (
              <RelatedServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
