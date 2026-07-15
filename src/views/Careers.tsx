"use client";

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useCareer } from '@/context/CareerContext';
import { 
  Briefcase, MapPin, Clock, ArrowUpRight, Users, Zap, Heart, 
  Coffee, Laptop, Globe, Sparkles, GraduationCap 
} from 'lucide-react';

const perks = [
  {
    icon: Laptop,
    title: 'Remote-First',
    description: 'Work from anywhere in the world. We believe in flexibility and trust.',
  },
  {
    icon: Heart,
    title: 'Health Benefits',
    description: 'Comprehensive health, dental, and vision insurance for you and your family.',
  },
  {
    icon: GraduationCap,
    title: 'Learning Budget',
    description: 'Annual budget for courses, conferences, and professional development.',
  },
  {
    icon: Coffee,
    title: 'Unlimited PTO',
    description: 'Take the time you need to recharge. We trust you to manage your time.',
  },
  {
    icon: Zap,
    title: 'Latest Tech',
    description: 'Work with cutting-edge technologies and the best tools in the industry.',
  },
  {
    icon: Users,
    title: 'Team Events',
    description: 'Regular team meetups, retreats, and virtual social events.',
  },
];

const openPositions = [
  {
    title: 'Senior Full-Stack Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Join our engineering team to build scalable web applications using React, Node.js, and modern cloud technologies.',
  },
  {
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'Create beautiful, user-centered designs for web and mobile applications that delight our clients.',
  },
  {
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Build and maintain our cloud infrastructure, CI/CD pipelines, and ensure system reliability.',
  },
  {
    title: 'Project Manager',
    department: 'Operations',
    location: 'Remote',
    type: 'Full-time',
    description: 'Lead project delivery, coordinate with clients and teams, and ensure successful project outcomes.',
  },
  {
    title: 'Mobile Developer (React Native)',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Develop cross-platform mobile applications that provide seamless user experiences.',
  },
  {
    title: 'Content Marketing Specialist',
    department: 'Marketing',
    location: 'Remote',
    type: 'Full-time',
    description: 'Create compelling content that showcases our expertise and attracts potential clients.',
  },
];

const values = [
  {
    icon: Sparkles,
    title: 'Excellence',
    description: 'We strive for excellence in everything we do, from code quality to client communication.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Great products are built by great teams. We believe in open communication and teamwork.',
  },
  {
    icon: Globe,
    title: 'Impact',
    description: 'We build products that make a difference. Every project is an opportunity to create value.',
  },
];

const Careers = () => {
  const { openPopup } = useCareer();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#FF6B35] rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[#4ECDC4] rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 border border-foreground/10 rounded-full mb-8">
              <Briefcase className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-sm font-mono uppercase tracking-wider">Join Our Team</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6">
              Build the <span className="brand-gradient-text">Future</span> With Us
            </h1>
            
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              We're looking for passionate individuals who want to create exceptional 
              digital experiences. Join our remote-first team and work on exciting 
              projects with clients worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-foreground/[0.02]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Our Values
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              These core values guide everything we do at Cloud9Webbers.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-background border border-foreground/10 p-8 text-center"
              >
                <div className="w-14 h-14 brand-gradient flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-foreground/60">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Why Work With Us
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              We believe in taking care of our team. Here's what you can expect when you join us.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {perks.map((perk, index) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-foreground/[0.02] border border-foreground/10 p-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-foreground/5 flex items-center justify-center flex-shrink-0">
                  <perk.icon className="w-5 h-5 text-[#FF6B35]" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{perk.title}</h3>
                  <p className="text-sm text-foreground/60">{perk.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-foreground/[0.02]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Open Positions
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              Find your next opportunity. All positions are remote-friendly.
            </p>
          </motion.div>
          
          <div className="max-w-4xl mx-auto space-y-4">
            {openPositions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-background border border-foreground/10 p-6 hover:border-foreground/20 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{position.title}</h3>
                      <span className="px-2 py-0.5 text-xs font-mono bg-foreground/5 text-foreground/60">
                        {position.department}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/60 mb-3">{position.description}</p>
                    <div className="flex items-center gap-4 text-sm text-foreground/50">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {position.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {position.type}
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={() => openPopup(position.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-foreground/20 hover:brand-gradient hover:border-transparent hover:text-white transition-all duration-300 font-medium text-sm"
                  >
                    Apply Now
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Don't See a Fit Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center bg-foreground text-background p-12 md:p-16 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 brand-gradient" />
            
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Don't See the Right Role?
            </h2>
            
            <p className="text-background/60 mb-8 max-w-xl mx-auto">
              We're always looking for talented individuals. Send us your resume 
              and we'll keep you in mind for future opportunities.
            </p>
            
            <button 
              onClick={() => openPopup()}
              className="inline-flex items-center gap-2 px-8 py-4 brand-gradient text-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Send Your Resume
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;
