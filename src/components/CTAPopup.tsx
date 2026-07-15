"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { X, Send, Clock } from 'lucide-react';
import { useCTA } from '@/context/CTAContext';
import { contactSchema, ContactFormValues } from '@/lib/schemas';
import { sendContactMessage } from '@/app/actions/email';

// Layered bubble backgrounds with staggered animation
const BubbleBackgrounds = ({ isVisible }: { isVisible: boolean }) => {
  const layers = [
    { offset: '0%', delay: 0, gradient: 'linear-gradient(135deg, hsl(172 100% 39%), hsl(205 100% 35%))' },
    { offset: '8%', delay: 0.08, gradient: 'linear-gradient(135deg, hsl(172 100% 45%), hsl(205 100% 42%))' },
    { offset: '16%', delay: 0.16, gradient: 'linear-gradient(135deg, hsl(172 100% 52%), hsl(205 100% 50%))' },
    { offset: '24%', delay: 0.24, gradient: 'linear-gradient(135deg, hsl(172 100% 60%), hsl(205 100% 58%))' },
    { offset: '32%', delay: 0.32, gradient: 'linear-gradient(135deg, hsl(172 100% 70%), hsl(205 100% 68%))' },
    { offset: '40%', delay: 0.4, gradient: 'linear-gradient(135deg, hsl(172 100% 82%), hsl(205 100% 80%))' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden rounded-2xl">
      {layers.map((layer, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full"
          style={{
            left: layer.offset,
            right: layer.offset,
            top: layer.offset,
            bottom: layer.offset,
            background: layer.gradient,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: isVisible ? 1 : 0 }}
          transition={{
            duration: 0.5,
            delay: isVisible ? layer.delay : 0,
            ease: [0.23, 1, 0.32, 1],
          }}
        />
      ))}
      {/* Final white layer that expands to fill */}
      <motion.div
        className="absolute bg-white rounded-full"
        style={{
          left: '40%',
          right: '40%',
          top: '40%',
          bottom: '40%',
        }}
        initial={{ scale: 0 }}
        animate={{ scale: isVisible ? 12 : 0 }}
        transition={{
          duration: 0.8,
          delay: isVisible ? 0.4 : 0,
          ease: [0.23, 1, 0.32, 1],
        }}
      />
    </div>
  );
};

export const CTAPopup = () => {
  const { isOpen, closePopup } = useCTA();
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', company: '', message: '' },
  });

  // Show content after bubble animation
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShowContent(true), 600);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
    }
  }, [isOpen]);

  // Reset form when popup closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        reset();
        setIsSubmitted(false);
      }, 300);
    }
  }, [isOpen, reset]);

  // Lock body scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePopup();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [closePopup]);

  const onSubmit = async (data: ContactFormValues) => {
    const result = await sendContactMessage(data, 'cta-popup');
    if (result.success) {
      setIsSubmitted(true);
      toast.success('Message sent!', {
        description: "Thanks for reaching out — we'll get back to you within 24 hours.",
      });
    } else {
      toast.error('Message not sent', { description: result.error });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 lg:p-8"
          onClick={closePopup}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Popup Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{
              duration: 0.4,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="relative w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup inner with bubble animation */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              {/* Gradient shadow effect */}
              <motion.div
                className="absolute -inset-2 rounded-3xl opacity-0"
                style={{
                  boxShadow: '-60px 0 180px -40px hsl(172 100% 39%), 60px 0 180px -40px hsl(205 100% 35%)',
                }}
                animate={{
                  opacity: showContent ? 0.8 : 0,
                }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />

              {/* Bubble backgrounds container */}
              <div className="relative overflow-hidden rounded-2xl">
                <BubbleBackgrounds isVisible={isOpen} />

                {/* Content */}
                <motion.div
                  className="relative z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: showContent ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <div className="w-full px-6 py-8 md:px-12 md:py-10 lg:px-14 lg:py-12">
                    {/* Close button */}
                    <motion.button
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: showContent ? 1 : 0, scale: showContent ? 1 : 0.5 }}
                      transition={{ delay: 0.5, duration: 0.3 }}
                      onClick={closePopup}
                      className="absolute top-5 right-5 z-20 w-11 h-11 flex items-center justify-center rounded-xl border border-border/60 bg-white/90 backdrop-blur-sm hover:border-foreground hover:bg-white transition-all duration-300 group shadow-sm"
                    >
                      <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                    </motion.button>

                    {!isSubmitted ? (
                      <>
                        {/* Header */}
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 30 }}
                          transition={{ delay: 0.55, duration: 0.5 }}
                          className="mb-6 lg:mb-8 text-center md:text-left"
                        >
                          <span className="inline-block text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 px-3 py-1 bg-secondary/60 rounded-full">
                            Start a Project
                          </span>
                          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-tight">
                            Let's create something amazing<span className="brand-gradient-text">.</span>
                          </h2>
                          <p className="text-muted-foreground mt-2 max-w-md text-sm lg:text-base leading-relaxed">
                            Tell us about your project and we'll get back to you within 24 hours.
                          </p>
                        </motion.div>

                        {/* Form */}
                        <motion.form
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 30 }}
                          transition={{ delay: 0.65, duration: 0.5 }}
                          onSubmit={handleSubmit(onSubmit)}
                          className="space-y-4 lg:space-y-5"
                          noValidate
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
                            {([
                              { id: 'name', label: 'Your Name', placeholder: 'John Doe', type: 'text' },
                              { id: 'email', label: 'Email Address', placeholder: 'john@company.com', type: 'email' },
                            ] as const).map((field) => {
                              const registration = register(field.id);
                              return (
                                <div
                                  key={field.id}
                                  className="relative"
                                >
                                  <label
                                    className={`text-xs font-mono uppercase tracking-wider transition-colors duration-300 block mb-2 ${
                                      focusedField === field.id ? 'brand-gradient-text' : 'text-muted-foreground'
                                    }`}
                                  >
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
                                    className="w-full bg-secondary/40 hover:bg-secondary/60 focus:bg-secondary/60 text-sm lg:text-base font-medium px-4 py-3 rounded-xl focus:outline-none placeholder:text-foreground/30 transition-colors duration-200 border border-transparent focus:border-border"
                                  />
                                  {errors[field.id] && (
                                    <p className="text-xs font-mono text-destructive mt-1.5">{errors[field.id]?.message}</p>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          <div className="relative">
                            <label
                              className={`text-xs font-mono uppercase tracking-wider transition-colors duration-300 block mb-2 ${
                                focusedField === 'company' ? 'brand-gradient-text' : 'text-muted-foreground'
                              }`}
                            >
                              Company (Optional)
                            </label>
                            <input
                              type="text"
                              {...register('company')}
                              onFocus={() => setFocusedField('company')}
                              onBlur={(e) => {
                                register('company').onBlur(e);
                                setFocusedField(null);
                              }}
                              placeholder="Your Company"
                              className="w-full bg-secondary/40 hover:bg-secondary/60 focus:bg-secondary/60 text-sm lg:text-base font-medium px-4 py-3 rounded-xl focus:outline-none placeholder:text-foreground/30 transition-colors duration-200 border border-transparent focus:border-border"
                            />
                          </div>

                          <div className="relative">
                            <label
                              className={`text-xs font-mono uppercase tracking-wider transition-colors duration-300 block mb-2 ${
                                focusedField === 'message' ? 'brand-gradient-text' : 'text-muted-foreground'
                              }`}
                            >
                              Project Details
                            </label>
                            <textarea
                              {...register('message')}
                              onFocus={() => setFocusedField('message')}
                              onBlur={(e) => {
                                register('message').onBlur(e);
                                setFocusedField(null);
                              }}
                              placeholder="Tell us about your project, goals, and timeline..."
                              rows={3}
                              className="w-full bg-secondary/40 hover:bg-secondary/60 focus:bg-secondary/60 text-sm lg:text-base font-medium px-4 py-3 rounded-xl focus:outline-none resize-none placeholder:text-foreground/30 transition-colors duration-200 border border-transparent focus:border-border"
                            />
                            {errors.message && (
                              <p className="text-xs font-mono text-destructive mt-1.5">{errors.message.message}</p>
                            )}
                          </div>

                          {/* Submit row */}
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-3">
                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="btn-aggressive inline-flex items-center gap-3 px-6 py-3 lg:px-8 lg:py-3.5 rounded-xl border border-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm lg:text-base"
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
                            <span className="text-xs lg:text-sm text-muted-foreground flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5" />
                              We respond within 24 hours
                            </span>
                          </div>
                        </motion.form>
                      </>
                    ) : (
                      /* Success State */
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                        className="text-center py-8 lg:py-12"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                          className="w-18 h-18 lg:w-20 lg:h-20 mx-auto mb-5 brand-gradient rounded-2xl flex items-center justify-center shadow-lg"
                          style={{ width: 72, height: 72 }}
                        >
                          <svg
                            className="w-9 h-9 lg:w-10 lg:h-10 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <motion.path
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ delay: 0.4, duration: 0.5 }}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </motion.div>
                        <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-2">
                          Message Sent<span className="brand-gradient-text">!</span>
                        </h3>
                        <p className="text-muted-foreground mb-5 max-w-sm mx-auto text-sm lg:text-base leading-relaxed">
                          Thanks for reaching out! We'll get back to you within 24 hours.
                        </p>
                        <button
                          onClick={closePopup}
                          className="btn-aggressive inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-foreground font-medium text-sm lg:text-base"
                        >
                          <span>Close</span>
                        </button>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
