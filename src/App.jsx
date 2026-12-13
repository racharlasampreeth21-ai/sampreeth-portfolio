import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PortfolioChatbot from './components/PortfolioChatbot';
import { TapeTransportBar } from './components/HardwareMotion';
import InteractiveCassetteBackground from './components/InteractiveCassetteBackground';

const DECK_MAP = {
  about: '01 // OVERVIEW',
  projects: '02 // SYSTEMS',
  credentials: '03 // CREDENTIALS',
  contact: '04 // CONTACT',
};

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState('');
  const [activeSection, setActiveSection] = useState('about');
  const [aiActive, setAiActive] = useState(false);

  useEffect(() => {
    const ids = ['about', 'projects', 'credentials', 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenChat = (initialPrompt = '') => {
    if (initialPrompt) {
      setQueuedPrompt(initialPrompt);
    }
    setChatOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-charcoal text-ivory telemetry-grid">
      {/* Interactive Playable Cassette Background Simulation */}
      <InteractiveCassetteBackground />

      {/* Cassette Tape Transport Progress Strip */}
      <TapeTransportBar activeDeck={DECK_MAP[activeSection] || '01 // OVERVIEW'} />

      {/* Subtle Film Grain Ambient Overlay */}
      <div className="film-grain fixed inset-0 z-20 opacity-60" />

      <Navbar onOpenChat={handleOpenChat} activeSection={activeSection} />

      <main className="relative z-10">
        <Hero onOpenChat={handleOpenChat} aiActive={aiActive} />
        <About />
        <Projects />
        <Credentials />
        <Contact />
      </main>

      <Footer />

      <PortfolioChatbot
        isOpen={chatOpen}
        onToggle={setChatOpen}
        queuedPrompt={queuedPrompt}
        onClearQueuedPrompt={() => setQueuedPrompt('')}
        onActivityChange={setAiActive}
      />
    </div>
  );
}
