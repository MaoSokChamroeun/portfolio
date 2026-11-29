import React, { useState, useEffect } from 'react';
import TechBackground from './components/TechBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = windowHeight > 0 ? (totalScroll / windowHeight) * 100 : 0;
      setScrollProgress(scroll);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#07090f] text-slate-100 font-sans selection:bg-violet-500/30 selection:text-violet-200 overflow-x-hidden">
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-slate-900/60">
        <div
          className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Ambient Animated Background Blobs + Cyber Grid */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-36 -left-36 w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-[130px] animate-glow" />
        <div className="absolute top-1/3 -right-32 w-[450px] h-[450px] rounded-full bg-cyan-500/15 blur-[130px] animate-float-delayed" />
        <div className="absolute -bottom-40 left-1/3 w-[520px] h-[520px] rounded-full bg-fuchsia-600/15 blur-[140px] animate-glow" />
        <div
          className="absolute inset-0 opacity-[0.06] animate-cyber-grid"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(34, 211, 238, 0.35) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(139, 92, 246, 0.35) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <TechBackground />
      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
