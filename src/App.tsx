import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { PageLoader } from './components/PageLoader';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FooterSection } from './components/FooterSection';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';
import { ProjectItem, SERVICES } from './data/portfolioData';

const DEFAULT_SERVICE = SERVICES[0].name;

function shouldSkipLoaderOnInit(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [showLoader, setShowLoader] = useState(() => !shouldSkipLoaderOnInit());
  const [heroRevealed, setHeroRevealed] = useState(() => shouldSkipLoaderOnInit());
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(DEFAULT_SERVICE);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    setHeroRevealed(true);
  }, []);

  const openContact = (serviceName = DEFAULT_SERVICE) => {
    setSelectedService(serviceName);
    setContactOpen(true);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showLoader && <PageLoader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      <main
        className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
        style={{ overflowX: 'clip' }}
      >
        <HeroSection
          revealed={heroRevealed}
          onOpenContact={() => openContact(DEFAULT_SERVICE)}
        />
        <MarqueeSection />
        <AboutSection onOpenContact={() => openContact(DEFAULT_SERVICE)} />
        <ServicesSection onSelectService={(serviceName) => openContact(serviceName)} />
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
        <FooterSection onOpenContact={() => openContact(DEFAULT_SERVICE)} />

      <ContactModal
        isOpen={contactOpen}
        initialService={selectedService}
        onClose={() => setContactOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(serviceLabel) => openContact(serviceLabel)}
      />
      </main>
    </>
  );
}
