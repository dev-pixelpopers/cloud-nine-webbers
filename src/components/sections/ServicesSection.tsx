"use client";

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { AnimatedParagraph } from '../AnimatedParagraph';

const services = [
  {
    id: '01',
    title: 'Web Development',
    subtitle: 'High-performance web applications built with React, Next.js, and Node.js — engineered for speed, scalability, and long-term maintainability',
    description: 'We build high-performance web applications that handle millions of users without breaking a sweat. Our tech stack includes React, Next.js, and Node.js — chosen for their reliability, developer experience, and long-term maintainability. Every project starts with architecture that scales.',
    approach: 'From initial concept to production deployment, we handle the full lifecycle. Code reviews, automated testing, CI/CD pipelines — the infrastructure that enterprise teams expect.',
    features: ['React / Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    href: '/services/web-development',
  },
  {
    id: '02',
    title: 'Mobile Apps',
    subtitle: 'Cross-platform iOS and Android apps with native performance — React Native and Flutter development that ships faster without compromising quality',
    description: 'Native performance meets cross-platform efficiency. We use React Native and Flutter to ship iOS and Android apps from a single codebase — cutting development time in half while delivering experiences users can\'t distinguish from native.',
    approach: 'We obsess over the details: gesture handling, animation curves, offline support. Your app should feel like it belongs on every device.',
    features: ['React Native', 'Flutter', 'iOS', 'Android'],
    href: '/services/mobile-apps',
  },
  {
    id: '03',
    title: 'UI/UX Design',
    subtitle: 'User-centered design that drives engagement and conversion — from research and wireframes to polished interfaces and complete design systems',
    description: 'Design is more than aesthetics — it\'s how users feel when they interact with your product. We create interfaces that are intuitive, accessible, and memorable. Every interaction is considered, every transition is intentional.',
    approach: 'User research informs every decision. We prototype rapidly, test with real users, and iterate until the experience is seamless. Design systems ensure consistency at scale.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    href: '/services/ui-ux-design',
  },
  {
    id: '04',
    title: 'SaaS Products',
    subtitle: 'End-to-end SaaS development including billing, multi-tenancy, analytics, and growth features — everything you need to launch and scale',
    description: 'Building a SaaS product requires more than code. It requires billing infrastructure, multi-tenant architecture, onboarding flows, analytics, and growth features. We\'ve built dozens of successful SaaS products — we know what works.',
    approach: 'We start with your business model and work backwards to the technical requirements. Subscription management, usage tracking, customer portals — all production-ready from day one.',
    features: ['MVP Development', 'Billing', 'Analytics', 'Scaling'],
    href: '/services/saas-products',
  },
  {
    id: '05',
    title: 'Cloud & DevOps',
    subtitle: 'Enterprise-grade cloud infrastructure on AWS, Azure, and GCP — auto-scaling, cost-optimized, and built with infrastructure as code',
    description: 'Your infrastructure should be invisible to your users — fast, reliable, and always available. We architect cloud solutions on AWS, Azure, and Google Cloud that auto-scale with demand and cost-optimize during quiet periods.',
    approach: 'Infrastructure as code means your environment is reproducible, auditable, and version-controlled. Kubernetes for orchestration, Terraform for provisioning, monitoring for peace of mind.',
    features: ['AWS / Azure', 'Kubernetes', 'CI/CD', 'Monitoring'],
    href: '/services/cloud-devops',
  },
  {
    id: '06',
    title: 'AI Integration',
    subtitle: 'Practical AI and machine learning solutions — from custom ML models to LLM integration, delivering measurable business value without the hype',
    description: 'AI isn\'t magic — it\'s a tool. We help you identify where machine learning and LLM integration can genuinely improve your product or operations. No hype, no buzzwords — just practical implementations that deliver measurable value.',
    approach: 'From custom ML models to GPT integration, we build AI features that solve real problems. Recommendation engines, content generation, predictive analytics — all tailored to your specific use case.',
    features: ['ML Models', 'LLM Integration', 'Automation', 'Analytics'],
    href: '/services/ai-integration',
  },
];

interface ServiceType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  approach: string;
  features: string[];
  href: string;
}

const ServiceRow = ({ service, index, isExpanded, onExpand }: { 
  service: ServiceType; 
  index: number;
  isExpanded: boolean;
  onExpand: () => void;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group cursor-pointer"
      onClick={onExpand}
    >
      <div className="border-b border-border py-5 relative overflow-hidden">
        {/* Background fill */}
        <motion.div
          className="absolute inset-0 bg-secondary/50"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          style={{ originY: 0 }}
        />

        <div className="relative grid grid-cols-12 items-center gap-4">
          {/* Number */}
          <motion.span 
            className="col-span-1 text-xs font-mono text-muted-foreground"
            animate={{ color: isExpanded ? 'hsl(var(--brand-teal))' : 'hsl(var(--muted-foreground))' }}
          >
            {service.id}
          </motion.span>

          {/* Title */}
          <div className="col-span-5 md:col-span-3">
            <motion.h3 
              className="text-2xl md:text-3xl font-bold tracking-tighter"
              animate={{ x: isExpanded ? 12 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {service.title}
            </motion.h3>
          </div>

          {/* Subtitle */}
          <motion.div 
            className="hidden md:block col-span-5 text-base text-muted-foreground leading-snug"
            animate={{ opacity: isExpanded ? 0 : 1 }}
          >
            {service.subtitle}
          </motion.div>

          {/* Arrow */}
          <div className="col-span-2 flex justify-end">
            <motion.div
              className="w-10 h-10 rounded-full border border-foreground/20 flex items-center justify-center"
              animate={{ 
                rotate: isExpanded ? 90 : 0,
                backgroundColor: isExpanded ? 'hsl(var(--foreground))' : 'transparent',
              }}
              transition={{ duration: 0.25 }}
            >
              <ArrowRight className={`w-4 h-4 transition-colors ${isExpanded ? 'text-background' : ''}`} />
            </motion.div>
          </div>
        </div>

        {/* Expanded content */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden relative"
        >
          <div className="pt-6 grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-5 md:col-start-2 space-y-4">
              <AnimatedParagraph className="text-muted-foreground leading-relaxed" delay={0.1}>
                {service.description}
              </AnimatedParagraph>
              <AnimatedParagraph className="text-muted-foreground/80 text-sm leading-relaxed" delay={0.3}>
                {service.approach}
              </AnimatedParagraph>
            </div>
            <div className="col-span-12 md:col-span-4 md:col-start-8">
              <span className="text-xs font-mono text-muted-foreground block mb-3">Core Technologies</span>
              <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((feature) => (
                  <span key={feature} className="px-3 py-1.5 text-xs font-mono border border-border bg-white">
                    {feature}
                  </span>
                ))}
              </div>
              <Link 
                href={service.href}
                className="inline-flex items-center gap-2 text-sm font-medium group"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="kinetic-underline pb-1">Learn more</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Brand line */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 brand-gradient"
          initial={{ width: 0 }}
          animate={{ width: isExpanded ? '100%' : 0 }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.div>
  );
};

export const ServicesSection = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-80px' });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="divider-bold mb-12" />

      <div className="container mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <motion.span 
              className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block"
              initial={{ opacity: 0 }}
              animate={isHeaderInView ? { opacity: 1 } : { opacity: 0 }}
            >
              [01 — Services]
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold tracking-tighter"
            >
              What we build<span className="brand-gradient-text">.</span>
            </motion.h2>
          </div>
          <motion.div 
            className="lg:col-span-5 lg:col-start-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed">
              Full-stack capabilities for companies that need more than templates. 
              We specialize in complex, custom software — the kind that becomes a 
              competitive advantage.
            </p>
          </motion.div>
        </div>

        {/* Services */}
        <div className="border-t border-border">
          {services.map((service, index) => (
            <ServiceRow 
              key={service.id} 
              service={service} 
              index={index}
              isExpanded={expandedIndex === index}
              onExpand={() => setExpandedIndex(expandedIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
