import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { DataAnalysisShowcase } from './components/DataAnalysisShowcase';
import { JourneySection } from './components/JourneySection';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { FloatingWhatsApp3D } from './components/FloatingWhatsApp3D';
import { GlobalAnimatedBackground } from './components/GlobalAnimatedBackground';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedServiceForContact, setSelectedServiceForContact] = useState<string>('Web Development');

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServiceForContact(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#EFEDE6] dark:bg-[#000000] text-[#000000] dark:text-[#EFEDE6] font-sans selection:bg-[#CD0000] selection:text-[#EFEDE6] antialiased transition-colors duration-300">
      {/* Global Animated 3D Interactive Background Canvas */}
      <GlobalAnimatedBackground />

      {/* Sticky Navigation Bar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Area */}
      <main className="relative z-10">
        {/* Hero with 3D Interactive Canvas & Editorial Portrait */}
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />

        {/* About Section */}
        <AboutSection />

        {/* Skills Section */}
        <SkillsSection />

        {/* Services Section */}
        <ServicesSection onSelectServiceForContact={handleSelectService} />

        {/* Featured Projects Section */}
        <ProjectsSection />

        {/* Dedicated Data Analysis Showcase */}
        <DataAnalysisShowcase />

        {/* Journey & Education Section */}
        <JourneySection />

        {/* Why Work With Me */}
        <WhyWorkWithMe />

        {/* 4-Step Process Section */}
        <ProcessSection />

        {/* Contact Section */}
        <ContactSection prefilledProjectType={selectedServiceForContact} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Digital CV / Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Screen Right-Bottom Fixed 3D WhatsApp Button */}
      <FloatingWhatsApp3D />
    </div>
    </ThemeProvider>
  );
}
