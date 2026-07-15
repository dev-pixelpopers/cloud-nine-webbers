"use client";

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    id: '01',
    quote: "Cloud9Webbers transformed our vision into reality. Their attention to detail and commitment to quality exceeded all our expectations. The team felt like an extension of our own.",
    context: "Working on a complete platform rebuild that now serves 50,000+ users daily.",
    author: "Sarah Chen",
    role: "CEO, TechVentures",
    company: "Series B Fintech",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: '02',
    quote: "Their technical expertise and professional approach made our complex project seem effortless. We launched on time, under budget, and the product exceeded our performance targets.",
    context: "Building a real-time analytics platform processing millions of transactions.",
    author: "Michael Roberts",
    role: "CTO, FinanceFlow",
    company: "Enterprise SaaS",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    id: '03',
    quote: "A game-changer for our startup. They didn't just build what we asked for — they challenged our assumptions and delivered a product our users absolutely love.",
    context: "From MVP to full product launch in just 4 months.",
    author: "Emily Watson",
    role: "Founder, HealthTech",
    company: "Digital Health Startup",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

export const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="py-20 bg-secondary/40 relative">
      <div className="container mx-auto px-6" ref={ref}>
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <motion.span 
              className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            >
              [05 — Testimonials]
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold tracking-tighter"
            >
              Client stories<span className="brand-gradient-text">.</span>
            </motion.h2>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentIndex((p) => (p - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 border border-foreground flex items-center justify-center hover:brand-gradient hover:border-transparent hover:text-white transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentIndex((p) => (p + 1) % testimonials.length)}
              className="w-10 h-10 border border-foreground flex items-center justify-center hover:brand-gradient hover:border-transparent hover:text-white transition-all duration-200"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <motion.div 
              key={currentIndex} 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="text-6xl font-bold tracking-tighter brand-gradient-text opacity-20 block mb-4">
                {testimonials[currentIndex].id}
              </span>
              <blockquote className="text-2xl md:text-3xl font-medium leading-tight tracking-tight mb-4">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              <p className="text-sm text-muted-foreground italic">
                {testimonials[currentIndex].context}
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-4">
            <motion.div
              key={`author-${currentIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="flex items-center gap-4 mb-4"
            >
              <img
                src={testimonials[currentIndex].avatar}
                alt={testimonials[currentIndex].author}
                className="w-14 h-14 object-cover grayscale"
              />
              <div>
                <div className="font-semibold">{testimonials[currentIndex].author}</div>
                <div className="text-sm text-muted-foreground font-mono">{testimonials[currentIndex].role}</div>
                <div className="text-xs text-muted-foreground/60">{testimonials[currentIndex].company}</div>
              </div>
            </motion.div>

            <div className="flex gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-0.5 transition-all duration-300 ${i === currentIndex ? 'w-10 brand-gradient' : 'w-4 bg-border hover:bg-muted-foreground'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
