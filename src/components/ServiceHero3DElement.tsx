"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue, MotionValue } from 'framer-motion';
import { useEffect } from 'react';

type ServiceType = 'web-development' | 'mobile-apps' | 'ui-ux-design' | 'saas-products' | 'cloud-devops' | 'ai-integration';

interface ServiceHero3DElementProps {
  serviceType: ServiceType;
}

/**
 * Service-specific 3D hero elements with parallax and mouse tracking
 * Each service gets a unique visual representation
 */
export const ServiceHero3DElement = ({ serviceType }: ServiceHero3DElementProps) => {
  const { scrollYProgress } = useScroll();
  
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  const springConfig = { stiffness: 50, damping: 20, mass: 1 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Smooth fade out on scroll with better timing
  const containerOpacity = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 0.6, 0]);
  const containerScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  const mouseInfluence = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  const renderServiceElement = () => {
    switch (serviceType) {
      case 'web-development':
        return <WebDevElement smoothMouseX={smoothMouseX} smoothMouseY={smoothMouseY} mouseInfluence={mouseInfluence} />;
      case 'mobile-apps':
        return <MobileAppElement smoothMouseX={smoothMouseX} smoothMouseY={smoothMouseY} mouseInfluence={mouseInfluence} />;
      case 'ui-ux-design':
        return <UIUXElement smoothMouseX={smoothMouseX} smoothMouseY={smoothMouseY} mouseInfluence={mouseInfluence} />;
      case 'saas-products':
        return <SaaSElement smoothMouseX={smoothMouseX} smoothMouseY={smoothMouseY} mouseInfluence={mouseInfluence} />;
      case 'cloud-devops':
        return <CloudElement smoothMouseX={smoothMouseX} smoothMouseY={smoothMouseY} mouseInfluence={mouseInfluence} />;
      case 'ai-integration':
        return <AIElement smoothMouseX={smoothMouseX} smoothMouseY={smoothMouseY} mouseInfluence={mouseInfluence} />;
      default:
        return null;
    }
  };

  return (
    <motion.div 
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ 
        perspective: '1200px',
        opacity: containerOpacity,
        scale: containerScale,
      }}
    >
      {/* Ambient brand glow */}
      <motion.div 
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(172 100% 39% / 0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.7, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(205 100% 35% / 0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      
      {renderServiceElement()}
    </motion.div>
  );
};

// Shared props for all service elements
interface ElementProps {
  smoothMouseX: MotionValue<number>;
  smoothMouseY: MotionValue<number>;
  mouseInfluence: MotionValue<number>;
}

// Web Development - Code brackets and browser window
const WebDevElement = ({ smoothMouseX, smoothMouseY, mouseInfluence }: ElementProps) => (
  <>
    {/* Main browser window */}
    <motion.div
      className="absolute"
      style={{
        right: '8vw',
        top: '25vh',
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * 30 * mouseInfluence.get()),
        y: useTransform(smoothMouseY, (v) => (v - 0.5) * 20 * mouseInfluence.get()),
        rotateX: useTransform(smoothMouseY, (v) => (v - 0.5) * -10 * mouseInfluence.get()),
        rotateY: useTransform(smoothMouseX, (v) => (v - 0.5) * 10 * mouseInfluence.get()),
      }}
    >
      <motion.div 
        className="w-[280px] h-[180px] md:w-[380px] md:h-[240px] rounded-xl relative"
        animate={{
          y: [0, -15, 0],
          rotateZ: [0, 1, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: `linear-gradient(135deg, 
            hsl(0 0% 100% / 0.95) 0%,
            hsl(210 30% 97% / 0.9) 100%
          )`,
          boxShadow: `
            0 25px 80px -20px hsl(210 50% 40% / 0.25),
            0 10px 30px -10px hsl(210 50% 50% / 0.15),
            inset 0 1px 0 hsl(0 0% 100% / 0.8)
          `,
          border: '1px solid hsl(210 20% 90% / 0.6)',
        }}
      >
        {/* Browser header */}
        <div className="absolute top-0 left-0 right-0 h-8 md:h-10 rounded-t-xl bg-gradient-to-b from-gray-100 to-gray-50 border-b border-gray-200/50 flex items-center px-3 gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <div className="w-3 h-3 rounded-full bg-green-400/80" />
          <div className="flex-1 mx-4 h-5 rounded bg-white/80 border border-gray-200/50" />
        </div>
        {/* Code lines */}
        <div className="absolute top-12 left-4 right-4 space-y-2">
          <div className="h-2 w-3/4 rounded bg-gradient-to-r from-brand-teal/30 to-brand-blue/20" />
          <div className="h-2 w-1/2 rounded bg-gray-200/60 ml-4" />
          <div className="h-2 w-2/3 rounded bg-gray-200/60 ml-4" />
          <div className="h-2 w-1/3 rounded bg-gradient-to-r from-brand-blue/20 to-brand-teal/30" />
          <div className="h-2 w-3/5 rounded bg-gray-200/60 ml-8" />
        </div>
      </motion.div>
    </motion.div>

    {/* Floating code bracket */}
    <motion.div
      className="absolute left-[5vw] top-[35vh]"
      animate={{
        y: [0, -20, 0],
        rotate: [-5, 5, -5],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * -20),
        y: useTransform(smoothMouseY, (v) => (v - 0.5) * -15),
      }}
    >
      <div className="text-6xl md:text-8xl font-mono font-bold brand-gradient-text opacity-40">
        {'</>'}
      </div>
    </motion.div>

    {/* Floating terminal */}
    <motion.div
      className="absolute right-[15vw] bottom-[20vh]"
      animate={{
        y: [0, 10, 0],
        x: [0, -5, 0],
      }}
      transition={{
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1,
      }}
    >
      <div className="w-32 h-20 md:w-44 md:h-28 rounded-lg bg-gray-900/90 p-2 shadow-2xl">
        <div className="flex gap-1 mb-2">
          <div className="w-2 h-2 rounded-full bg-red-500/70" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
          <div className="w-2 h-2 rounded-full bg-green-500/70" />
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded bg-green-400/40" />
          <div className="h-1.5 w-3/4 rounded bg-gray-600/60" />
          <div className="h-1.5 w-1/2 rounded bg-brand-teal/40" />
        </div>
      </div>
    </motion.div>
  </>
);

// Mobile Apps - Phone and app icons
const MobileAppElement = ({ smoothMouseX, smoothMouseY, mouseInfluence }: ElementProps) => (
  <>
    {/* Main phone */}
    <motion.div
      className="absolute"
      style={{
        right: '10vw',
        top: '20vh',
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * 35 * mouseInfluence.get()),
        y: useTransform(smoothMouseY, (v) => (v - 0.5) * 25 * mouseInfluence.get()),
        rotateX: useTransform(smoothMouseY, (v) => (v - 0.5) * -12 * mouseInfluence.get()),
        rotateY: useTransform(smoothMouseX, (v) => (v - 0.5) * 15 * mouseInfluence.get()),
      }}
    >
      <motion.div 
        className="w-[140px] h-[280px] md:w-[180px] md:h-[360px] rounded-[2rem] relative"
        animate={{
          y: [0, -20, 0],
          rotateZ: [0, 2, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: `linear-gradient(145deg, 
            hsl(220 15% 20%) 0%,
            hsl(220 20% 12%) 100%
          )`,
          boxShadow: `
            0 40px 100px -30px hsl(220 50% 10% / 0.5),
            0 20px 50px -20px hsl(220 50% 20% / 0.3),
            inset 0 1px 0 hsl(0 0% 100% / 0.1)
          `,
          border: '3px solid hsl(220 15% 25%)',
        }}
      >
        {/* Screen */}
        <div className="absolute top-4 left-2 right-2 bottom-4 rounded-[1.5rem] bg-gradient-to-br from-brand-teal/20 to-brand-blue/30 overflow-hidden">
          {/* Status bar */}
          <div className="h-6 flex items-center justify-between px-4">
            <div className="text-[8px] text-white/60 font-mono">9:41</div>
            <div className="flex gap-1">
              <div className="w-3 h-1.5 rounded-sm bg-white/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
            </div>
          </div>
          {/* App grid */}
          <div className="grid grid-cols-3 gap-2 p-3 mt-4">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="aspect-square rounded-xl"
                style={{
                  background: i % 3 === 0 
                    ? 'linear-gradient(135deg, hsl(172 100% 39%), hsl(205 100% 35%))'
                    : i % 3 === 1
                    ? 'hsl(0 0% 100% / 0.2)'
                    : 'hsl(280 60% 60% / 0.4)',
                }}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        </div>
        {/* Notch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-5 bg-black rounded-full" />
      </motion.div>
    </motion.div>

    {/* Secondary phone */}
    <motion.div
      className="absolute left-[8vw] top-[30vh]"
      animate={{
        y: [0, 15, 0],
        rotateZ: [-8, -5, -8],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.5,
      }}
      style={{
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * -25),
        y: useTransform(smoothMouseY, (v) => (v - 0.5) * -20),
      }}
    >
      <div className="w-[100px] h-[200px] md:w-[120px] md:h-[240px] rounded-[1.5rem] bg-gradient-to-br from-gray-200 to-gray-100 shadow-xl opacity-60 border-2 border-gray-300">
        <div className="absolute top-3 left-1.5 right-1.5 bottom-3 rounded-[1.2rem] bg-gradient-to-br from-brand-blue/10 to-brand-teal/20" />
      </div>
    </motion.div>

    {/* Floating notification */}
    <motion.div
      className="absolute right-[20vw] bottom-[25vh]"
      animate={{
        y: [0, -10, 0],
        x: [0, 5, 0],
        scale: [1, 1.02, 1],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="px-4 py-3 rounded-2xl bg-white shadow-lg flex items-center gap-3">
        <div className="w-8 h-8 rounded-full brand-gradient" />
        <div className="space-y-1">
          <div className="h-2 w-20 rounded bg-gray-300" />
          <div className="h-1.5 w-14 rounded bg-gray-200" />
        </div>
      </div>
    </motion.div>
  </>
);

// UI/UX Design - Pen, color palette, grids
const UIUXElement = ({ smoothMouseX, smoothMouseY, mouseInfluence }: ElementProps) => (
  <>
    {/* Main design canvas */}
    <motion.div
      className="absolute"
      style={{
        right: '8vw',
        top: '22vh',
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * 30 * mouseInfluence.get()),
        y: useTransform(smoothMouseY, (v) => (v - 0.5) * 20 * mouseInfluence.get()),
        rotateX: useTransform(smoothMouseY, (v) => (v - 0.5) * -8 * mouseInfluence.get()),
        rotateY: useTransform(smoothMouseX, (v) => (v - 0.5) * 12 * mouseInfluence.get()),
      }}
    >
      <motion.div 
        className="w-[260px] h-[200px] md:w-[340px] md:h-[260px] rounded-2xl relative overflow-hidden"
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: 'linear-gradient(135deg, hsl(0 0% 100%) 0%, hsl(220 20% 98%) 100%)',
          boxShadow: `
            0 30px 80px -25px hsl(220 50% 50% / 0.2),
            0 15px 40px -15px hsl(220 50% 50% / 0.15)
          `,
          border: '1px solid hsl(220 20% 90%)',
        }}
      >
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(hsl(220 20% 85%) 1px, transparent 1px),
              linear-gradient(90deg, hsl(220 20% 85%) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
          }}
        />
        {/* Design elements */}
        <div className="absolute top-6 left-6 w-24 h-16 rounded-lg brand-gradient opacity-60" />
        <div className="absolute top-8 right-6 w-16 h-16 rounded-full border-4 border-brand-teal/40" />
        <div className="absolute bottom-6 left-8 w-32 h-3 rounded bg-gray-300/60" />
        <div className="absolute bottom-12 left-8 w-24 h-3 rounded bg-gray-200/60" />
      </motion.div>
    </motion.div>

    {/* Color palette */}
    <motion.div
      className="absolute left-[6vw] top-[35vh]"
      animate={{
        y: [0, -15, 0],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * -20),
      }}
    >
      <div className="flex gap-2 p-3 rounded-2xl bg-white shadow-xl">
        {['#00C9B7', '#0066B3', '#F59E0B', '#EC4899', '#8B5CF6'].map((color, i) => (
          <motion.div
            key={color}
            className="w-8 h-8 md:w-10 md:h-10 rounded-lg"
            style={{ backgroundColor: color }}
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.15,
            }}
          />
        ))}
      </div>
    </motion.div>

    {/* Pen cursor */}
    <motion.div
      className="absolute right-[25vw] bottom-[30vh]"
      animate={{
        x: [0, 30, 50, 30, 0],
        y: [0, -20, -10, 10, 0],
        rotate: [45, 45, 45, 45, 45],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="w-2 h-12 bg-gradient-to-b from-gray-700 to-gray-500 rounded-t-full shadow-lg transform origin-bottom" />
      <div className="w-2 h-3 bg-gradient-to-b from-brand-teal to-brand-blue -mt-1 rounded-b-sm" />
    </motion.div>

    {/* Floating frames */}
    <motion.div
      className="absolute right-[12vw] bottom-[15vh]"
      animate={{
        y: [0, 8, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="w-16 h-20 border-2 border-brand-teal/30 rounded-lg" />
      <div className="absolute -top-2 -left-2 w-16 h-20 border-2 border-brand-blue/30 rounded-lg" />
    </motion.div>
  </>
);

// SaaS Products - Dashboard and charts
const SaaSElement = ({ smoothMouseX, smoothMouseY, mouseInfluence }: ElementProps) => (
  <>
    {/* Main dashboard */}
    <motion.div
      className="absolute"
      style={{
        right: '6vw',
        top: '20vh',
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * 35 * mouseInfluence.get()),
        y: useTransform(smoothMouseY, (v) => (v - 0.5) * 25 * mouseInfluence.get()),
        rotateX: useTransform(smoothMouseY, (v) => (v - 0.5) * -10 * mouseInfluence.get()),
        rotateY: useTransform(smoothMouseX, (v) => (v - 0.5) * 12 * mouseInfluence.get()),
      }}
    >
      <motion.div 
        className="w-[300px] h-[200px] md:w-[400px] md:h-[260px] rounded-2xl relative overflow-hidden"
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: 'linear-gradient(135deg, hsl(220 25% 15%) 0%, hsl(220 30% 10%) 100%)',
          boxShadow: `
            0 35px 90px -25px hsl(220 60% 10% / 0.5),
            0 20px 50px -20px hsl(220 60% 20% / 0.3)
          `,
          border: '1px solid hsl(220 20% 25%)',
        }}
      >
        {/* Sidebar */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-white/5 border-r border-white/10">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`w-6 h-6 mx-auto mt-3 rounded ${i === 0 ? 'brand-gradient' : 'bg-white/10'}`} />
          ))}
        </div>
        {/* Header */}
        <div className="absolute top-0 left-12 right-0 h-10 border-b border-white/10 flex items-center px-4 gap-2">
          <div className="h-2 w-20 rounded bg-white/20" />
          <div className="ml-auto flex gap-2">
            <div className="w-6 h-6 rounded-full bg-brand-teal/30" />
          </div>
        </div>
        {/* Charts */}
        <div className="absolute top-14 left-16 right-4 bottom-4 grid grid-cols-2 gap-3">
          {/* Line chart */}
          <div className="bg-white/5 rounded-lg p-2">
            <div className="h-1.5 w-12 rounded bg-white/20 mb-2" />
            <svg className="w-full h-16" viewBox="0 0 100 40">
              <path
                d="M0,35 Q25,30 35,20 T60,15 T85,25 T100,10"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="2"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00C9B7" />
                  <stop offset="100%" stopColor="#0066B3" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          {/* Bar chart */}
          <div className="bg-white/5 rounded-lg p-2">
            <div className="h-1.5 w-10 rounded bg-white/20 mb-2" />
            <div className="flex items-end gap-1 h-16">
              {[60, 80, 45, 90, 70, 85].map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t"
                  style={{
                    height: `${h}%`,
                    background: i % 2 === 0 ? 'hsl(172 100% 39% / 0.6)' : 'hsl(205 100% 35% / 0.6)',
                  }}
                  animate={{ scaleY: [0.9, 1, 0.9] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>
          </div>
          {/* Stats cards */}
          <div className="col-span-2 grid grid-cols-3 gap-2">
            {['$12.4k', '2,847', '94.2%'].map((stat, i) => (
              <div key={i} className="bg-white/5 rounded-lg p-2 text-center">
                <div className="text-xs text-white/80 font-mono">{stat}</div>
                <div className="h-1 w-8 mx-auto mt-1 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>

    {/* Floating metric card */}
    <motion.div
      className="absolute left-[8vw] top-[40vh]"
      animate={{
        y: [0, -10, 0],
        x: [0, 5, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="px-4 py-3 rounded-xl bg-white shadow-xl">
        <div className="text-2xl font-bold brand-gradient-text">+127%</div>
        <div className="text-xs text-gray-500">Growth</div>
      </div>
    </motion.div>
  </>
);

// Cloud & DevOps - Cloud and servers
const CloudElement = ({ smoothMouseX, smoothMouseY, mouseInfluence }: ElementProps) => (
  <>
    {/* Main cloud */}
    <motion.div
      className="absolute"
      style={{
        right: '10vw',
        top: '18vh',
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * 40 * mouseInfluence.get()),
        y: useTransform(smoothMouseY, (v) => (v - 0.5) * 25 * mouseInfluence.get()),
        rotateX: useTransform(smoothMouseY, (v) => (v - 0.5) * -8 * mouseInfluence.get()),
        rotateY: useTransform(smoothMouseX, (v) => (v - 0.5) * 10 * mouseInfluence.get()),
      }}
    >
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Cloud shape using circles */}
        <div className="relative w-[200px] h-[120px] md:w-[280px] md:h-[160px]">
          <motion.div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[60%] rounded-full"
            style={{
              background: 'linear-gradient(135deg, hsl(205 80% 95%) 0%, hsl(205 60% 85%) 100%)',
              boxShadow: '0 20px 60px -20px hsl(205 50% 50% / 0.3)',
            }}
          />
          <motion.div 
            className="absolute bottom-[30%] left-[15%] w-[45%] h-[55%] rounded-full"
            style={{
              background: 'linear-gradient(135deg, hsl(172 60% 92%) 0%, hsl(172 50% 82%) 100%)',
              boxShadow: '0 15px 40px -15px hsl(172 50% 50% / 0.2)',
            }}
          />
          <motion.div 
            className="absolute bottom-[25%] right-[10%] w-[50%] h-[60%] rounded-full"
            style={{
              background: 'linear-gradient(135deg, hsl(0 0% 98%) 0%, hsl(205 40% 90%) 100%)',
              boxShadow: '0 15px 40px -15px hsl(205 50% 50% / 0.2)',
            }}
          />
          {/* Upload arrow */}
          <motion.div
            className="absolute bottom-[20%] left-1/2 -translate-x-1/2"
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18M17 8l4 4m0 0l-4 4" />
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>

    {/* Server rack */}
    <motion.div
      className="absolute left-[6vw] top-[35vh]"
      animate={{
        y: [0, 10, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.5,
      }}
      style={{
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * -25),
      }}
    >
      <div className="w-20 md:w-28 p-2 rounded-lg bg-gradient-to-b from-gray-700 to-gray-900 shadow-xl">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-6 mb-1 rounded bg-gray-600 flex items-center px-2 gap-1">
            <motion.div
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: i < 3 ? '#00C9B7' : '#F59E0B' }}
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
            />
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-brand-blue"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
            />
          </div>
        ))}
      </div>
    </motion.div>

    {/* Connection lines */}
    <motion.svg
      className="absolute left-[15vw] top-[45vh] w-[200px] h-[100px] opacity-30"
      animate={{
        opacity: [0.2, 0.4, 0.2],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
      }}
    >
      <path
        d="M0,50 Q50,20 100,50 T200,50"
        fill="none"
        stroke="url(#cloudGradient)"
        strokeWidth="2"
        strokeDasharray="5,5"
      />
      <defs>
        <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00C9B7" />
          <stop offset="100%" stopColor="#0066B3" />
        </linearGradient>
      </defs>
    </motion.svg>
  </>
);

// AI Integration - Neural network and brain
const AIElement = ({ smoothMouseX, smoothMouseY, mouseInfluence }: ElementProps) => (
  <>
    {/* Neural network visualization */}
    <motion.div
      className="absolute"
      style={{
        right: '8vw',
        top: '20vh',
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * 35 * mouseInfluence.get()),
        y: useTransform(smoothMouseY, (v) => (v - 0.5) * 25 * mouseInfluence.get()),
        rotateX: useTransform(smoothMouseY, (v) => (v - 0.5) * -10 * mouseInfluence.get()),
        rotateY: useTransform(smoothMouseX, (v) => (v - 0.5) * 15 * mouseInfluence.get()),
      }}
    >
      <motion.div
        className="w-[250px] h-[250px] md:w-[320px] md:h-[320px] relative"
        animate={{
          rotateZ: [0, 360],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {/* Orbital rings */}
        {[0, 60, 120].map((rotation, i) => (
          <motion.div
            key={i}
            className="absolute inset-0 border-2 rounded-full"
            style={{
              borderColor: i === 0 ? 'hsl(172 100% 39% / 0.3)' : i === 1 ? 'hsl(205 100% 35% / 0.3)' : 'hsl(280 60% 60% / 0.2)',
              transform: `rotateX(${60 + i * 10}deg) rotateY(${rotation}deg)`,
            }}
          />
        ))}
        {/* Center core */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full"
          style={{
            background: 'radial-gradient(circle, hsl(172 100% 39%) 0%, hsl(205 100% 35%) 100%)',
            boxShadow: '0 0 60px 20px hsl(172 100% 39% / 0.3)',
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        {/* Orbiting nodes */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 rounded-full bg-white shadow-lg"
            style={{
              top: '50%',
              left: '50%',
              transformOrigin: `0 ${80 + i * 15}px`,
            }}
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
          />
        ))}
      </motion.div>
    </motion.div>

    {/* AI chip */}
    <motion.div
      className="absolute left-[5vw] top-[30vh]"
      animate={{
        y: [0, -15, 0],
        rotateZ: [0, 5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        x: useTransform(smoothMouseX, (v) => (v - 0.5) * -20),
      }}
    >
      <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl p-3 relative">
        {/* Chip grid */}
        <div className="grid grid-cols-4 gap-1 h-full">
          {[...Array(16)].map((_, i) => (
            <motion.div
              key={i}
              className="rounded-sm"
              style={{
                background: i % 5 === 0 ? 'linear-gradient(135deg, #00C9B7, #0066B3)' : 'hsl(220 20% 25%)',
              }}
              animate={{
                opacity: i % 5 === 0 ? [0.5, 1, 0.5] : 1,
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
        {/* Pins */}
        <div className="absolute -left-1 top-1/2 -translate-y-1/2 space-y-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-2 h-1 bg-gray-500 rounded-l" />
          ))}
        </div>
        <div className="absolute -right-1 top-1/2 -translate-y-1/2 space-y-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-2 h-1 bg-gray-500 rounded-r" />
          ))}
        </div>
      </div>
    </motion.div>

    {/* Data flow particles */}
    <motion.div className="absolute right-[25vw] bottom-[25vh]">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: 'linear-gradient(135deg, #00C9B7, #0066B3)',
          }}
          animate={{
            x: [0, 100, 0],
            y: [i * 15, i * 15 + 20, i * 15],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.div>
  </>
);

export default ServiceHero3DElement;
