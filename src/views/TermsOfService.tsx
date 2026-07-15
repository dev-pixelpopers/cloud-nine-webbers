"use client";

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FileText, Scale, AlertCircle, CreditCard, Ban, RefreshCw, Mail } from 'lucide-react';

const sections = [
  {
    icon: FileText,
    title: 'Agreement to Terms',
    content: [
      'By accessing or using Cloud9Webbers services, you agree to be bound by these Terms of Service.',
      'If you disagree with any part of these terms, you may not access our services.',
      'We reserve the right to update these terms at any time. Continued use constitutes acceptance of changes.',
      'These terms apply to all visitors, users, and clients of our services.',
    ],
  },
  {
    icon: Scale,
    title: 'Services & Deliverables',
    content: [
      'Cloud9Webbers provides web development, mobile app development, UI/UX design, and related digital services.',
      'Project scope, timelines, and deliverables are defined in individual project agreements or proposals.',
      'All work product becomes client property upon full payment, unless otherwise specified in the agreement.',
      'We maintain the right to showcase completed projects in our portfolio unless a confidentiality clause is in effect.',
    ],
  },
  {
    icon: CreditCard,
    title: 'Payment Terms',
    content: [
      'Payment schedules are outlined in individual project proposals and must be adhered to accordingly.',
      'Standard terms require a deposit before project commencement and milestone-based payments.',
      'Late payments may incur interest charges and may result in project suspension.',
      'All prices are quoted in the agreed currency and are subject to applicable taxes.',
    ],
  },
  {
    icon: AlertCircle,
    title: 'Intellectual Property',
    content: [
      'Upon full payment, clients receive full ownership of custom-developed code and designs.',
      'Third-party libraries, frameworks, and tools remain under their respective licenses.',
      'Cloud9Webbers retains the right to use general knowledge and techniques developed during projects.',
      'Pre-existing intellectual property used in projects remains the property of its original owner.',
    ],
  },
  {
    icon: Ban,
    title: 'Limitations of Liability',
    content: [
      'Cloud9Webbers is not liable for indirect, incidental, or consequential damages arising from service use.',
      'Our liability is limited to the amount paid by the client for the specific service in question.',
      'We do not guarantee uninterrupted or error-free service operation.',
      'Clients are responsible for maintaining backups of their data and content.',
    ],
  },
  {
    icon: RefreshCw,
    title: 'Revisions & Support',
    content: [
      'Revision policies are specified in individual project agreements.',
      'Post-launch support and maintenance terms are outlined separately in service agreements.',
      'Additional revisions beyond the agreed scope may incur additional charges.',
      'Bug fixes within the warranty period are provided at no additional cost.',
    ],
  },
];

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-10 w-96 h-96 bg-[#FF6B35] rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#4ECDC4] rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 border border-foreground/10 rounded-full mb-8">
              <Scale className="w-4 h-4 text-[#4ECDC4]" />
              <span className="text-sm font-mono uppercase tracking-wider">Legal Agreement</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6">
              Terms of <span className="brand-gradient-text">Service</span>
            </h1>
            
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto mb-8">
              Please read these terms carefully before engaging our services. 
              These terms govern your use of Cloud9Webbers services and establish 
              the legal relationship between you and our company.
            </p>
            
            <p className="text-sm text-foreground/40 font-mono">
              Effective date: February 5, 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-20 bg-foreground/[0.02]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                className="bg-background border border-foreground/10 p-8 md:p-10"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 brand-gradient flex items-center justify-center flex-shrink-0">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight pt-2">
                    {section.title}
                  </h2>
                </div>
                
                <ul className="space-y-4 text-foreground/70">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4ECDC4] mt-2.5 flex-shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 brand-gradient rounded-full mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Need Clarification?
            </h2>
            
            <p className="text-lg text-foreground/60 mb-8 max-w-2xl mx-auto">
              If you have any questions about these Terms of Service or need 
              further clarification on any clause, our legal team is here to help.
            </p>
            
            <a 
              href="mailto:legal@cloud9webbers.com" 
              className="inline-flex items-center gap-2 px-8 py-4 brand-gradient text-white font-medium hover:opacity-90 transition-opacity"
            >
              <Mail className="w-5 h-5" />
              legal@cloud9webbers.com
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsOfService;
