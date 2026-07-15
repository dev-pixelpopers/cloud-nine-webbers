"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { X, Send, Briefcase, Upload, FileText } from 'lucide-react';
import { useCareer } from '@/context/CareerContext';
import {
  careerApplicationSchema,
  CareerApplicationValues,
  RESUME_MAX_SIZE_BYTES,
  RESUME_ALLOWED_TYPES,
} from '@/lib/schemas';
import { sendCareerApplication } from '@/app/actions/email';

// Layered bubble backgrounds with staggered animation
const BubbleBackgrounds = ({ isVisible }: { isVisible: boolean }) => {
  const layers = [
    { offset: '0%', delay: 0, gradient: 'linear-gradient(135deg, hsl(14 100% 55%), hsl(172 100% 39%))' },
    { offset: '8%', delay: 0.08, gradient: 'linear-gradient(135deg, hsl(14 100% 60%), hsl(172 100% 45%))' },
    { offset: '16%', delay: 0.16, gradient: 'linear-gradient(135deg, hsl(14 100% 65%), hsl(172 100% 52%))' },
    { offset: '24%', delay: 0.24, gradient: 'linear-gradient(135deg, hsl(14 100% 72%), hsl(172 100% 60%))' },
    { offset: '32%', delay: 0.32, gradient: 'linear-gradient(135deg, hsl(14 100% 80%), hsl(172 100% 70%))' },
    { offset: '40%', delay: 0.4, gradient: 'linear-gradient(135deg, hsl(14 100% 88%), hsl(172 100% 82%))' },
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

export const CareerApplicationPopup = () => {
  const { isOpen, selectedPosition, closePopup } = useCareer();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerApplicationValues>({
    resolver: zodResolver(careerApplicationSchema),
    defaultValues: { name: '', email: '', phone: '', linkedin: '', portfolio: '', coverLetter: '' },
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
        setResumeFile(null);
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > RESUME_MAX_SIZE_BYTES) {
      toast.error('Resume file is too large (max 4MB).');
      e.target.value = '';
      return;
    }
    if (file.type && !RESUME_ALLOWED_TYPES.includes(file.type)) {
      toast.error('Resume must be a PDF, DOC, or DOCX file.');
      e.target.value = '';
      return;
    }
    setResumeFile(file);
  };

  const onSubmit = async (data: CareerApplicationValues) => {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('phone', data.phone || '');
    formData.append('linkedin', data.linkedin || '');
    formData.append('portfolio', data.portfolio || '');
    formData.append('coverLetter', data.coverLetter);
    formData.append('position', selectedPosition || '');
    if (resumeFile) {
      formData.append('resume', resumeFile);
    }

    const result = await sendCareerApplication(formData);
    if (result.success) {
      setIsSubmitted(true);
      toast.success('Application submitted!', {
        description: 'Thank you for your interest — our team will review your application soon.',
      });
    } else {
      toast.error('Application not sent', { description: result.error });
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
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup inner with bubble animation */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              {/* Gradient shadow effect */}
              <motion.div
                className="absolute -inset-2 rounded-3xl opacity-0"
                style={{
                  boxShadow: '-60px 0 180px -40px hsl(14 100% 55%), 60px 0 180px -40px hsl(172 100% 39%)',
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
                          <span className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 px-3 py-1 bg-secondary/60 rounded-full">
                            <Briefcase className="w-3.5 h-3.5" />
                            Career Application
                          </span>
                          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-tight">
                            Join our team<span className="brand-gradient-text">.</span>
                          </h2>
                          {selectedPosition && (
                            <p className="text-muted-foreground mt-2 max-w-md text-sm lg:text-base leading-relaxed">
                              Applying for: <span className="font-semibold text-foreground">{selectedPosition}</span>
                            </p>
                          )}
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
                              { id: 'name', label: 'Full Name', placeholder: 'John Doe', type: 'text' },
                              { id: 'email', label: 'Email Address', placeholder: 'john@email.com', type: 'email' },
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

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
                            <div className="relative">
                              <label
                                className={`text-xs font-mono uppercase tracking-wider transition-colors duration-300 block mb-2 ${
                                  focusedField === 'phone' ? 'brand-gradient-text' : 'text-muted-foreground'
                                }`}
                              >
                                Phone Number
                              </label>
                              <input
                                type="tel"
                                {...register('phone')}
                                onFocus={() => setFocusedField('phone')}
                                onBlur={(e) => {
                                  register('phone').onBlur(e);
                                  setFocusedField(null);
                                }}
                                placeholder="+1 (555) 123-4567"
                                className="w-full bg-secondary/40 hover:bg-secondary/60 focus:bg-secondary/60 text-sm lg:text-base font-medium px-4 py-3 rounded-xl focus:outline-none placeholder:text-foreground/30 transition-colors duration-200 border border-transparent focus:border-border"
                              />
                              {errors.phone && (
                                <p className="text-xs font-mono text-destructive mt-1.5">{errors.phone.message}</p>
                              )}
                            </div>

                            <div className="relative">
                              <label
                                className={`text-xs font-mono uppercase tracking-wider transition-colors duration-300 block mb-2 ${
                                  focusedField === 'linkedin' ? 'brand-gradient-text' : 'text-muted-foreground'
                                }`}
                              >
                                LinkedIn (Optional)
                              </label>
                              <input
                                type="url"
                                {...register('linkedin')}
                                onFocus={() => setFocusedField('linkedin')}
                                onBlur={(e) => {
                                  register('linkedin').onBlur(e);
                                  setFocusedField(null);
                                }}
                                placeholder="linkedin.com/in/yourprofile"
                                className="w-full bg-secondary/40 hover:bg-secondary/60 focus:bg-secondary/60 text-sm lg:text-base font-medium px-4 py-3 rounded-xl focus:outline-none placeholder:text-foreground/30 transition-colors duration-200 border border-transparent focus:border-border"
                              />
                              {errors.linkedin && (
                                <p className="text-xs font-mono text-destructive mt-1.5">{errors.linkedin.message}</p>
                              )}
                            </div>
                          </div>

                          <div className="relative">
                            <label
                              className={`text-xs font-mono uppercase tracking-wider transition-colors duration-300 block mb-2 ${
                                focusedField === 'portfolio' ? 'brand-gradient-text' : 'text-muted-foreground'
                              }`}
                            >
                              Portfolio/Website (Optional)
                            </label>
                            <input
                              type="url"
                              {...register('portfolio')}
                              onFocus={() => setFocusedField('portfolio')}
                              onBlur={(e) => {
                                register('portfolio').onBlur(e);
                                setFocusedField(null);
                              }}
                              placeholder="https://yourportfolio.com"
                              className="w-full bg-secondary/40 hover:bg-secondary/60 focus:bg-secondary/60 text-sm lg:text-base font-medium px-4 py-3 rounded-xl focus:outline-none placeholder:text-foreground/30 transition-colors duration-200 border border-transparent focus:border-border"
                            />
                            {errors.portfolio && (
                              <p className="text-xs font-mono text-destructive mt-1.5">{errors.portfolio.message}</p>
                            )}
                          </div>

                          {/* Resume Upload */}
                          <div className="relative">
                            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">
                              Resume / CV
                            </label>
                            <div className="relative">
                              <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileChange}
                                className="hidden"
                                id="resume-upload"
                              />
                              <label
                                htmlFor="resume-upload"
                                className={`w-full flex items-center justify-center gap-3 bg-secondary/40 hover:bg-secondary/60 text-sm lg:text-base font-medium px-4 py-4 rounded-xl cursor-pointer transition-colors duration-200 border-2 border-dashed ${
                                  resumeFile ? 'border-[#4ECDC4] bg-[#4ECDC4]/5' : 'border-border/60 hover:border-border'
                                }`}
                              >
                                {resumeFile ? (
                                  <>
                                    <FileText className="w-5 h-5 text-[#4ECDC4]" />
                                    <span className="text-foreground">{resumeFile.name}</span>
                                  </>
                                ) : (
                                  <>
                                    <Upload className="w-5 h-5 text-muted-foreground" />
                                    <span className="text-muted-foreground">Upload your resume (PDF, DOC, DOCX)</span>
                                  </>
                                )}
                              </label>
                            </div>
                          </div>

                          <div className="relative">
                            <label
                              className={`text-xs font-mono uppercase tracking-wider transition-colors duration-300 block mb-2 ${
                                focusedField === 'coverLetter' ? 'brand-gradient-text' : 'text-muted-foreground'
                              }`}
                            >
                              Cover Letter / Message
                            </label>
                            <textarea
                              {...register('coverLetter')}
                              onFocus={() => setFocusedField('coverLetter')}
                              onBlur={(e) => {
                                register('coverLetter').onBlur(e);
                                setFocusedField(null);
                              }}
                              placeholder="Tell us why you'd be a great fit for this role..."
                              rows={3}
                              className="w-full bg-secondary/40 hover:bg-secondary/60 focus:bg-secondary/60 text-sm lg:text-base font-medium px-4 py-3 rounded-xl focus:outline-none resize-none placeholder:text-foreground/30 transition-colors duration-200 border border-transparent focus:border-border"
                            />
                            {errors.coverLetter && (
                              <p className="text-xs font-mono text-destructive mt-1.5">{errors.coverLetter.message}</p>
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
                                    Submitting...
                                  </>
                                ) : (
                                  <>
                                    Submit Application <Send className="w-4 h-4" />
                                  </>
                                )}
                              </span>
                            </button>
                            <span className="text-xs lg:text-sm text-muted-foreground flex items-center gap-2">
                              <Briefcase className="w-3.5 h-3.5" />
                              We review all applications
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
                          Application Submitted<span className="brand-gradient-text">!</span>
                        </h3>
                        <p className="text-muted-foreground mb-5 max-w-sm mx-auto text-sm lg:text-base leading-relaxed">
                          Thank you for your interest! Our team will review your application and get back to you soon.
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
