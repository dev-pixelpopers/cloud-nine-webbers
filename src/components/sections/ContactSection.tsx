"use client";

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Send, Mail, MapPin, Phone, ArrowUpRight, Clock, Calendar } from 'lucide-react';
import { AnimatedParagraph } from '../AnimatedParagraph';
import { useCTA } from '@/context/CTAContext';
import { contactSchema, ContactFormValues } from '@/lib/schemas';
import { sendContactMessage } from '@/app/actions/email';

export const ContactSection = () => {
  const ref = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { openPopup } = useCTA();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', company: '', message: '' },
  });

  // Scroll-based decorative element
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const decorY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const onSubmit = async (data: ContactFormValues) => {
    const result = await sendContactMessage(data, 'contact-section');
    if (result.success) {
      toast.success('Message sent!', {
        description: "Thanks for reaching out — we'll get back to you within 24 hours.",
      });
      reset();
    } else {
      toast.error('Message not sent', { description: result.error });
    }
  };

  return (
    <section id="contact" className="py-20 bg-white relative" ref={sectionRef}>
      <div className="divider-bold mb-12" />

      {/* Decorative scroll element */}
      <motion.div
        className="absolute right-6 top-24 w-px h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden lg:block"
        style={{ y: decorY }}
      />

      <div className="container mx-auto px-6" ref={ref}>
        {/* Header */}
        <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <motion.span
              className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            >
              [07 — Contact]
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter"
            >
              Let's build something amazing<span className="brand-gradient-text">.</span>
            </motion.h2>
          </div>
          <motion.div
            className="lg:col-span-5 lg:col-start-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
          >
            <AnimatedParagraph className="text-muted-foreground leading-relaxed" delay={0.25}>
              Whether you're launching a new product or improving an existing one, we'd love to hear about your project. Most partnerships start with a simple conversation.
            </AnimatedParagraph>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              {([
                { id: 'name', label: 'Name', placeholder: 'John Doe', type: 'text' },
                { id: 'email', label: 'Email', placeholder: 'john@company.com', type: 'email' },
                { id: 'company', label: 'Company', placeholder: 'Your Company', type: 'text' },
              ] as const).map((field) => {
                const registration = register(field.id);
                return (
                  <div key={field.id} className="relative border-b border-border pb-3">
                    <label className={`text-xs font-mono uppercase tracking-wider transition-colors ${focusedField === field.id ? 'brand-gradient-text' : 'text-muted-foreground'}`}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      {...registration}
                      onFocus={() => setFocusedField(field.id)}
                      onBlur={(e) => {
                        registration.onBlur(e);
                        setFocusedField(null);
                      }}
                      placeholder={field.placeholder}
                      className="w-full bg-transparent text-xl font-medium mt-1 focus:outline-none placeholder:text-foreground/20"
                    />
                    <motion.div
                      className="absolute bottom-0 left-0 h-0.5 brand-gradient"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: focusedField === field.id ? 1 : 0 }}
                      style={{ originX: 0, width: '100%' }}
                    />
                    {errors[field.id] && (
                      <p className="text-xs font-mono text-destructive mt-2">{errors[field.id]?.message}</p>
                    )}
                  </div>
                );
              })}

              <div className="relative border-b border-border pb-3">
                <label className={`text-xs font-mono uppercase tracking-wider transition-colors ${focusedField === 'message' ? 'brand-gradient-text' : 'text-muted-foreground'}`}>
                  Message
                </label>
                <textarea
                  {...register('message')}
                  onFocus={() => setFocusedField('message')}
                  onBlur={(e) => {
                    register('message').onBlur(e);
                    setFocusedField(null);
                  }}
                  placeholder="Tell us about your project, timeline, and goals..."
                  rows={3}
                  className="w-full bg-transparent text-xl font-medium mt-1 focus:outline-none resize-none placeholder:text-foreground/20"
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 brand-gradient"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focusedField === 'message' ? 1 : 0 }}
                  style={{ originX: 0, width: '100%' }}
                />
                {errors.message && (
                  <p className="text-xs font-mono text-destructive mt-2">{errors.message.message}</p>
                )}
              </div>

              <div className="flex items-center justify-between pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-aggressive inline-flex items-center gap-3 px-8 py-4 border border-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="flex items-center gap-2">
                    {isSubmitting ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-current border-t-transparent rounded-full inline-block"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send className="w-4 h-4" />
                      </>
                    )}
                  </span>
                </button>
                <span className="text-xs text-muted-foreground hidden md:block">
                  We respond within 24 hours
                </span>
              </div>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-4 lg:col-start-9 space-y-8"
          >
            <div>
              <AnimatedParagraph className="text-muted-foreground leading-relaxed mb-4" delay={0.35}>
                Ready to start? Let's discuss your project and explore how we can help you build something great.
              </AnimatedParagraph>
              <AnimatedParagraph className="text-sm text-muted-foreground/70 leading-relaxed" delay={0.5}>
                No sales pitches, no pressure. Just a straightforward conversation about your needs and our approach.
              </AnimatedParagraph>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, text: 'info@cloud9webbers.com', label: 'Email us' },
                { icon: Phone, text: '+92 332 7986150', label: 'Call us' },
                { icon: MapPin, text: 'Karachi, Pakistan', label: 'Our location' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                >
                  <div className="w-10 h-10 icon-bold rounded flex items-center justify-center">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-sm font-medium block">{item.text}</span>
                    <span className="text-xs text-muted-foreground">{item.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="p-5 border border-border bg-secondary/30 relative"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 brand-gradient" />
              <div className="flex items-start gap-3 mb-3">
                <Calendar className="w-4 h-4 text-muted-foreground mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Book a discovery call</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    30-minute conversation to understand your goals, discuss approach, and answer questions. No commitment required.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <Clock className="w-3 h-3" />
                <span>Available Mon-Fri, 9am-6pm PKT</span>
              </div>
              <button
                onClick={openPopup}
                className="inline-flex items-center gap-2 text-sm font-medium group"
              >
                <span className="kinetic-underline">Schedule a Call</span>
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
