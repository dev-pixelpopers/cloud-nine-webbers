"use client";

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'FinTech Dashboard',
    category: 'Web Application',
    year: '2025',
    client: 'Series B Fintech',
    description: 'A comprehensive financial management platform serving 50,000+ users with real-time portfolio tracking, AI-powered insights, and institutional-grade security.',
    challenge: 'The client needed to replace a legacy system while maintaining 99.99% uptime for trading operations.',
    result: '3x improvement in page load times. 40% increase in user engagement after launch.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&h=900&fit=crop',
    tags: ['React', 'Node.js', 'AI/ML', 'PostgreSQL'],
  },
  {
    id: '02',
    title: 'Healthcare Platform',
    category: 'Mobile Application',
    year: '2024',
    client: 'Digital Health Startup',
    description: 'A patient-centric mobile app connecting healthcare providers with patients through secure messaging, appointment scheduling, and telehealth integration.',
    challenge: 'HIPAA compliance was non-negotiable. We needed enterprise-grade security in a consumer-friendly experience.',
    result: 'Successfully processed 100,000+ patient interactions in first 6 months. Featured in App Store Health category.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&h=900&fit=crop',
    tags: ['React Native', 'Firebase', 'HIPAA'],
  },
  {
    id: '03',
    title: 'Commerce Engine',
    category: 'SaaS Platform',
    year: '2024',
    client: 'E-commerce Enabler',
    description: 'A white-label multi-vendor marketplace platform with advanced inventory management, automated fulfillment, and integrated payment processing.',
    challenge: 'Building a platform flexible enough to power very different marketplace models — from B2B wholesale to D2C retail.',
    result: 'Now powers 12 independent marketplaces. Processing $50M+ in annual GMV.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&h=900&fit=crop',
    tags: ['Next.js', 'Stripe', 'AWS'],
  },
  {
    id: '04',
    title: 'AI Analytics Suite',
    category: 'Enterprise Software',
    year: '2025',
    client: 'Fortune 500 Retailer',
    description: 'Machine learning-powered business intelligence platform providing predictive analytics, demand forecasting, and automated reporting for retail operations.',
    challenge: 'Processing petabytes of historical data to generate real-time predictions accurate enough to drive inventory decisions.',
    result: '15% reduction in overstock. $12M in annual savings from optimized inventory management.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&h=900&fit=crop',
    tags: ['Python', 'TensorFlow', 'Kubernetes'],
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="grid grid-cols-12 gap-4 py-10 border-b border-border relative">
        {/* Number */}
        <motion.span 
          className="col-span-1 text-6xl font-bold tracking-tighter text-foreground/5"
          animate={{ color: isHovered ? 'hsl(var(--brand-teal) / 0.2)' : 'hsl(var(--foreground) / 0.05)' }}
        >
          {project.id}
        </motion.span>

        {/* Info */}
        <div className="col-span-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-mono text-muted-foreground">{project.category}</span>
            <span className="w-4 h-px bg-border" />
            <span className="text-xs font-mono text-muted-foreground">{project.year}</span>
            <span className="w-4 h-px bg-border" />
            <span className="text-xs font-mono text-muted-foreground/60">{project.client}</span>
          </div>
          
          <motion.h3 
            className="text-3xl md:text-4xl font-bold tracking-tighter mb-3"
            animate={{ x: isHovered ? 8 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h3>
          
          <motion.p
            className="text-muted-foreground mb-4 max-w-lg leading-relaxed"
            animate={{ opacity: isHovered ? 1 : 0.7 }}
          >
            {project.description}
          </motion.p>

          {/* Expanded details on hover */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-4">
              <div>
                <span className="text-xs font-mono text-muted-foreground block mb-1">Challenge</span>
                <p className="text-sm text-muted-foreground/80">{project.challenge}</p>
              </div>
              <div>
                <span className="text-xs font-mono text-muted-foreground block mb-1">Result</span>
                <p className="text-sm text-foreground font-medium">{project.result}</p>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="px-2 py-1 text-xs font-mono border border-border">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="col-span-4 relative overflow-hidden bg-secondary">
          <motion.div
            className="absolute inset-0"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: isHovered ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>
          <motion.span
            className="absolute inset-0 flex items-center justify-center text-xs font-mono text-muted-foreground"
            animate={{ opacity: isHovered ? 0 : 1 }}
          >
            [ Hover to preview ]
          </motion.span>
        </div>

        {/* Arrow */}
        <div className="col-span-1 flex items-center justify-end">
          <motion.div
            className="w-10 h-10 rounded-full border border-foreground flex items-center justify-center"
            animate={{ 
              backgroundColor: isHovered ? 'hsl(var(--foreground))' : 'transparent',
              scale: isHovered ? 1.1 : 1
            }}
            transition={{ duration: 0.3 }}
          >
            <ArrowUpRight className={`w-4 h-4 ${isHovered ? 'text-white' : ''}`} />
          </motion.div>
        </div>

        {/* Brand line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 brand-gradient"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{ originX: 0 }}
        />
      </div>
    </motion.div>
  );
};

export const PortfolioSection = () => {
  const headerRef = useRef(null);
  const sectionRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-80px' });
  
  // Scroll-based animation for decorative element
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });
  
  const decorY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <section id="portfolio" className="py-20 bg-white relative" ref={sectionRef}>
      <div className="divider-bold mb-12" />

      {/* Decorative scroll element */}
      <motion.div
        className="absolute right-8 top-20 w-px h-40 bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden lg:block"
        style={{ y: decorY }}
      />

      <div className="container mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <motion.span 
              className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block"
              initial={{ opacity: 0 }}
              animate={isHeaderInView ? { opacity: 1 } : { opacity: 0 }}
            >
              [04 — Work]
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold tracking-tighter"
            >
              Case studies<span className="brand-gradient-text">.</span>
            </motion.h2>
          </div>
          <motion.div 
            className="lg:col-span-5 lg:col-start-8 flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-4">
              Selected projects that demonstrate our capabilities. Each represents 
              a unique challenge solved with thoughtful engineering and design.
            </p>
            <a
              href="#"
              className="group inline-flex items-center gap-3 text-sm font-medium self-start"
            >
              <span className="kinetic-underline pb-0.5">View all projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Projects */}
        <div>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
