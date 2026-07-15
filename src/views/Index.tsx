import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ScrollElements } from '@/components/ScrollElements';
import { Depth3DElement } from '@/components/Depth3DElement';

const Index = () => {
  return (
    <div className="min-h-screen bg-white text-foreground overflow-x-hidden">
      {/* Visible 3D depth element - moves across sections on scroll */}
      <Depth3DElement />
      
      {/* Cross-section floating elements */}
      <ScrollElements />
      
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyUsSection />
        <ProcessSection />
        <PortfolioSection />
        <TestimonialsSection />
        <TechStackSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
