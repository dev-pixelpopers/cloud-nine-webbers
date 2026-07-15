"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCTA } from '@/context/CTAContext';

const navItems = [
  { label: 'Services', href: '#services', hasMenu: true },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  {
    id: '01',
    title: 'Web Development',
    tagline: 'Blazing fast, scalable web applications',
    href: '/services/web-development',
  },
  {
    id: '02',
    title: 'Mobile Apps',
    tagline: 'Native experiences, cross-platform reach',
    href: '/services/mobile-apps',
  },
  {
    id: '03',
    title: 'UI/UX Design',
    tagline: 'Interfaces that captivate and convert',
    href: '/services/ui-ux-design',
  },
  {
    id: '04',
    title: 'SaaS Products',
    tagline: 'From zero to launch, end-to-end',
    href: '/services/saas-products',
  },
  {
    id: '05',
    title: 'Cloud & DevOps',
    tagline: 'Infrastructure that scales infinitely',
    href: '/services/cloud-devops',
  },
  {
    id: '06',
    title: 'AI Integration',
    tagline: 'Intelligent automation, real results',
    href: '/services/ai-integration',
  },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('');
  const { openPopup } = useCTA();
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Determine active section (in page order)
      const sections = ['services', 'about', 'process', 'portfolio', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    const section = href.replace('#', '');
    return activeSection === section;
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-aggressive ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-sm border-b border-border' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo - icon with expanding logo text on hover */}
            <Link 
              href="/" 
              className="flex items-center relative group"
            >
              {/* Container for combined logo */}
              <div className="relative h-10 flex items-center">
                {/* Icon - always visible on left */}
                <div className="relative z-10 flex-shrink-0">
                  <img 
                    src="/assets/logo-icon.png" 
                    alt="Cloud9" 
                    className="h-12 w-auto"
                  />
                </div>
                
                {/* Logo text - slides in from right of icon on hover */}
                <div className="overflow-hidden ml-0 w-0 group-hover:w-[140px] group-hover:ml-2 transition-all duration-500 ease-aggressive">
                  <div className="flex items-center h-10 whitespace-nowrap opacity-0 translate-x-[-20px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400 delay-100 ease-aggressive">
                    <span className="text-xl font-bold tracking-tight">
                      <img src="/assets/logo.png" alt="Cloud9Webbers" className="h-10 w-auto" />

                    </span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.hasMenu && setIsServicesOpen(true)}
                  onMouseLeave={() => item.hasMenu && setIsServicesOpen(false)}
                >
                  {isHomePage ? (
                    <a
                      href={item.href}
                      className={`relative px-5 py-2 text-sm font-medium transition-colors duration-300 group ${
                        isActive(item.href) ? 'text-foreground' : 'text-foreground/70 hover:text-foreground'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span 
                        className={`absolute bottom-1 left-5 right-5 h-0.5 brand-gradient transition-transform duration-300 ease-aggressive origin-left ${
                          isActive(item.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  ) : (
                    <Link
                      href={`/${item.href}`}
                      className="relative px-5 py-2 text-sm font-medium transition-colors duration-300 group text-foreground/70 hover:text-foreground"
                    >
                      <span>{item.label}</span>
                      <span className="absolute bottom-1 left-5 right-5 h-0.5 brand-gradient transition-transform duration-300 ease-aggressive origin-left scale-x-0 group-hover:scale-x-100" />
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button with brand gradient hover */}
            <div className="hidden lg:block">
              <button 
                onClick={openPopup}
                className="btn-aggressive inline-flex items-center gap-2 px-6 py-3 border border-foreground text-sm font-medium"
              >
                <span className="flex items-center gap-2">
                  Let's Talk
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Services Mega Menu */}
      <AnimatePresence>
        {isServicesOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="fixed top-20 left-0 right-0 z-40 bg-white border-b border-border"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <div className="container mx-auto px-6 py-12">
              <div className="grid grid-cols-12 gap-8">
                {/* Left side - title */}
                <div className="col-span-3">
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    Our Services
                  </span>
                  <h3 className="text-3xl font-bold mt-2 tracking-tight">
                    What we
                    <br />
                    build<span className="brand-gradient-text">.</span>
                  </h3>
                </div>

                {/* Right side - services grid */}
                <div className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-6">
                  {services.map((service, index) => (
                    <Link
                      key={service.id}
                      href={service.href}
                      className="group relative py-4 border-t border-border block"
                      onMouseEnter={() => setHoveredService(service.id)}
                      onMouseLeave={() => setHoveredService(null)}
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05, ease: [0.23, 1, 0.32, 1] }}
                      >
                        {/* Animated background */}
                        <motion.div
                          className="absolute inset-0 bg-secondary/50"
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: hoveredService === service.id ? 1 : 0 }}
                          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                          style={{ originY: 0 }}
                        />
                        
                        {/* Brand accent line on hover */}
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-0.5 brand-gradient"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: hoveredService === service.id ? 1 : 0 }}
                          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                          style={{ originX: 0 }}
                        />
                        
                        <div className="relative">
                          <div className="flex items-start justify-between mb-2">
                            <span className="text-xs font-mono text-muted-foreground">{service.id}</span>
                            <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                          </div>
                          <h4 className="text-lg font-semibold tracking-tight mb-1 group-hover:translate-x-1 transition-transform duration-300">
                            {service.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {service.tagline}
                          </p>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-white"
          >
            <div className="flex flex-col h-full pt-24 pb-8 px-6">
              {/* Mobile logo - show full logo directly in mobile menu */}
              <div className="mb-8">
                <Link 
                  href="/" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex items-center"
                >
                  <img 
                    src="/assets/logo.png" 
                    alt="Cloud9Webbers" 
                    className="h-10 w-auto"
                  />
                </Link>
              </div>

              <div className="flex-1 flex flex-col gap-2">
                {navItems.map((item, index) => (
                  isHomePage ? (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-4xl font-bold tracking-tight py-3 border-b border-border hover:pl-4 transition-all duration-300 ${
                        isActive(item.href) ? 'brand-gradient-text' : ''
                      }`}
                    >
                      {item.label}
                    </motion.a>
                  ) : (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <Link
                        href={`/${item.href}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-4xl font-bold tracking-tight py-3 border-b border-border hover:pl-4 transition-all duration-300 block"
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  )
                ))}
              </div>
              
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openPopup();
                }}
                className="btn-aggressive inline-flex items-center justify-center gap-2 px-8 py-4 border border-foreground text-lg font-medium w-full"
              >
                <span className="flex items-center gap-2">
                  Let's Talk
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
