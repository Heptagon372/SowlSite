
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Activities } from './components/Activities';
import { OwlAssistant } from './components/OwlAssistant';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'activities', 'assistant'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 400;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Background Spline/Animation Layer - Reduced blur and increased opacity */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-60">
        <iframe 
          src="https://my.spline.design/moonparallax-XbL1CrOOFMYdIBWqi5q3KP5t/" 
          frameBorder="0" 
          width="100%" 
          height="100%"
          className="scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050608]/40 to-[#050608]"></div>
      </div>

      <div className="relative z-10 flex flex-col">
        <Navbar activeSection={activeSection} />
        
        <main>
          <section id="home">
            <Hero />
          </section>
          
          <section id="about" className="py-20 md:py-32">
            <About />
          </section>
          
          <section id="activities" className="py-20 bg-black/20">
            <Activities />
          </section>
          
          <section id="assistant" className="py-20">
            <OwlAssistant />
          </section>
        </main>

        <Footer />
      </div>

      {/* Global Visual Effects */}
      <div className="scanline"></div>
    </div>
  );
};

export default App;
