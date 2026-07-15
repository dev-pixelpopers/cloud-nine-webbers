"use client";

import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Github, Linkedin, Twitter, Instagram, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useCTA } from '@/context/CTAContext';
import { newsletterSchema, NewsletterValues } from '@/lib/schemas';
import { subscribeNewsletter } from '@/app/actions/email';

const NewsletterForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (data: NewsletterValues) => {
    const result = await subscribeNewsletter(data);
    if (result.success) {
      toast.success('Subscribed!', { description: "You're on the list — welcome aboard." });
      reset();
    } else {
      toast.error('Subscription failed', { description: result.error });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="flex gap-2">
        <input
          type="email"
          {...register('email')}
          placeholder="Enter your email"
          className="w-64 px-4 py-3 bg-transparent border border-background/20 text-sm focus:outline-none focus:border-background/40 placeholder:text-background/40"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-3 brand-gradient text-foreground text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Subscribing...' : 'Subscribe'}
        </button>
      </div>
      {errors.email && (
        <p className="text-xs font-mono text-red-400 mt-2">{errors.email.message}</p>
      )}
    </form>
  );
};

const footerLinks = {
  services: [
    { label: 'Web Development', href: '/services/web-development', isRoute: true },
    { label: 'Mobile Apps', href: '/services/mobile-apps', isRoute: true },
    { label: 'UI/UX Design', href: '/services/ui-ux-design', isRoute: true },
    { label: 'SaaS Products', href: '/services/saas-products', isRoute: true },
    { label: 'Cloud & DevOps', href: '/services/cloud-devops', isRoute: true },
    { label: 'AI Integration', href: '/services/ai-integration', isRoute: true },
  ],
  company: [
    { label: 'About Us', href: '/#about', isRoute: false },
    { label: 'Our Process', href: '/#process', isRoute: false },
    { label: 'Portfolio', href: '/#portfolio', isRoute: false },
    { label: 'Careers', href: '/careers', isRoute: true },
  ],
  resources: [
    { label: 'Privacy Policy', href: '/privacy-policy', isRoute: true },
    { label: 'Terms of Service', href: '/terms-of-service', isRoute: true },
    { label: 'Contact Us', href: '/#contact', isRoute: false },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export const Footer = () => {
  const { openPopup } = useCTA();

  return (
    <footer className="relative pt-32 pb-12 bg-foreground text-background">
      {/* Brand gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 brand-gradient" />

      {/* Large CTA section */}
      <div className="container mx-auto px-6 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none">
            Ready to
            <br />
            start<span className="brand-gradient-text">?</span>
          </h2>
          
          <button 
            onClick={openPopup}
            className="group inline-flex items-center gap-4"
          >
            <span className="text-2xl font-medium">Let's Talk</span>
            <span className="w-16 h-16 rounded-full border border-background/30 flex items-center justify-center group-hover:brand-gradient group-hover:border-transparent transition-all duration-400">
              <ArrowUpRight className="w-6 h-6" />
            </span>
          </button>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="h-px bg-background/10 mb-16" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          {/* Brand - using actual logo */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-6 bg-white">
              <img 
                src="/assets/logo.png" 
                alt="Cloud9Webbers" 
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-background/60 text-sm leading-relaxed mb-8 max-w-xs">
              We're a team of passionate developers and designers crafting digital 
              experiences that make a difference.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 border border-background/20 flex items-center justify-center hover:brand-gradient hover:border-transparent transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-xs font-mono uppercase tracking-wider text-background/40 mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  {link.isRoute ? (
                    <Link
                      href={link.href}
                      className="text-sm text-background/60 hover:text-background transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-background/60 hover:text-background transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-background/40 mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  {link.isRoute ? (
                    <Link
                      href={link.href}
                      className="text-sm text-background/60 hover:text-background transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-background/60 hover:text-background transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-background/40 mb-6">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  {link.isRoute ? (
                    <Link
                      href={link.href}
                      className="text-sm text-background/60 hover:text-background transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-background/60 hover:text-background transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter with brand accent */}
        <div className="border border-background/10 p-8 mb-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 brand-gradient" />
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
              <p className="text-background/60 text-sm">
                Subscribe to our newsletter for the latest insights and updates.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-background/10">
          <p className="text-sm text-background/40 font-mono">
            © {new Date().getFullYear()} Cloud9Webbers. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-sm text-background/40 hover:text-background transition-colors duration-300"
            >
              Privacy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-sm text-background/40 hover:text-background transition-colors duration-300"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
