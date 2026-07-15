"use client";

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Shield, Lock, Eye, Database, UserCheck, Mail } from 'lucide-react';

const sections = [
  {
    icon: Database,
    title: 'Information We Collect',
    content: [
      'Personal information you provide directly (name, email, phone number) when contacting us or using our services.',
      'Technical data such as IP address, browser type, device information, and cookies when you visit our website.',
      'Usage data including pages visited, time spent on site, and navigation patterns to improve user experience.',
      'Communication records when you interact with our team through email, chat, or phone.',
    ],
  },
  {
    icon: Eye,
    title: 'How We Use Your Information',
    content: [
      'To provide, maintain, and improve our services and products.',
      'To communicate with you about projects, updates, and promotional materials (with your consent).',
      'To personalize your experience and deliver relevant content.',
      'To analyze website usage and optimize performance.',
      'To comply with legal obligations and protect our rights.',
    ],
  },
  {
    icon: Lock,
    title: 'Data Security',
    content: [
      'We implement industry-standard security measures including SSL encryption, secure servers, and regular security audits.',
      'Access to personal data is restricted to authorized personnel only.',
      'We regularly update our security practices to address emerging threats.',
      'In the event of a data breach, we will notify affected users within 72 hours as required by law.',
    ],
  },
  {
    icon: UserCheck,
    title: 'Your Rights',
    content: [
      'Access: You can request a copy of the personal data we hold about you.',
      'Correction: You can request correction of inaccurate or incomplete data.',
      'Deletion: You can request deletion of your personal data (subject to legal requirements).',
      'Opt-out: You can unsubscribe from marketing communications at any time.',
      'Data Portability: You can request your data in a machine-readable format.',
    ],
  },
  {
    icon: Shield,
    title: 'Third-Party Services',
    content: [
      'We may use third-party analytics tools (e.g., Google Analytics) to understand website usage.',
      'Payment processing is handled by secure third-party providers who have their own privacy policies.',
      'We do not sell your personal information to third parties.',
      'Third-party integrations are vetted for security and privacy compliance.',
    ],
  },
];

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-96 h-96 bg-[#FF6B35] rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#4ECDC4] rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 border border-foreground/10 rounded-full mb-8">
              <Shield className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-sm font-mono uppercase tracking-wider">Your Privacy Matters</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6">
              Privacy <span className="brand-gradient-text">Policy</span>
            </h1>
            
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto mb-8">
              At Cloud9Webbers, we are committed to protecting your privacy and ensuring 
              the security of your personal information. This policy explains how we collect, 
              use, and safeguard your data.
            </p>
            
            <p className="text-sm text-foreground/40 font-mono">
              Last updated: February 5, 2026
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
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] mt-2.5 flex-shrink-0" />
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
              Questions About Privacy?
            </h2>
            
            <p className="text-lg text-foreground/60 mb-8 max-w-2xl mx-auto">
              If you have any questions about this Privacy Policy or how we handle your data, 
              please don't hesitate to contact us.
            </p>
            
            <a 
              href="mailto:privacy@cloud9webbers.com" 
              className="inline-flex items-center gap-2 px-8 py-4 brand-gradient text-white font-medium hover:opacity-90 transition-opacity"
            >
              <Mail className="w-5 h-5" />
              privacy@cloud9webbers.com
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
