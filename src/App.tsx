import { MotionConfig } from 'motion/react';
import {
  CursorGlow,
  ScrollProgressBar,
  WhatsAppFloatButton,
} from './components/BrandElements';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { CreativeLanguageSection } from './components/CreativeLanguageSection';
import { ProcessSection } from './components/ProcessSection';
import { ToolsSection } from './components/ToolsSection';
import { PricingSection } from './components/PricingSection';
import { TermsSection } from './components/TermsSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#171526] text-[#F8F5FC] relative selection:bg-[#F08BCB]/30 selection:text-[#F8F5FC]">
        <ScrollProgressBar />
        <CursorGlow />
        <Header />

        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ServicesSection />
          <CreativeLanguageSection />
          <ProcessSection />
          <ToolsSection />
          <PricingSection />
          <TermsSection />
        </main>

        <ContactFooter />
        <WhatsAppFloatButton />
      </div>
    </MotionConfig>
  );
}
