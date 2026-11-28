import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import ConstellationBackground from './components/ConstellationBackground';
import MouseFollowGlow from './components/MouseFollowGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Contributions from './components/Contributions';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="relative min-h-screen text-neutral-100 selection:bg-amber-500/25 selection:text-amber-300">
        {/* Full-page drifting constellation background */}
        <ConstellationBackground />

        {/* Ambient Subtle Radial Glow Mouse Tracker */}
        <MouseFollowGlow />

        {/* Global Navigation Bar */}
        <Navbar />

        {/* Main Content Layout */}
        <main className="relative z-10 flex flex-col">
          {/* Section 1: Hero */}
          <Hero />

          {/* Section 2: About Me (1 Mark) */}
          <About />

          {/* Section 3: Skills (1.5 Marks) */}
          <Skills />

          {/* Section 4: S&AI Open-Source Contributions (3 Marks - Primary Focus) */}
          <Contributions />

          {/* Section 5: Projects (2.5 Marks) */}
          <Projects />

          {/* Section 6: Education & Achievements (1 Mark) */}
          <Education />

          {/* Section 7: Contact (1 Mark) */}
          <Contact />
        </main>

        {/* Academic Portfolio Footer */}
        <Footer />
      </div>
    </>
  );
}
