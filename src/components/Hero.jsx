import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Send,
  Sparkles,
  Terminal,
  Code2,
  Cpu,
  Layers,
  ChevronDown
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import ThreeVisual from './ThreeVisual';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [currentTaglineIndex, setCurrentTaglineIndex] = useState(0);

  // Cycling animated taglines highlighting interests
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTaglineIndex((prev) => (prev + 1) % personalInfo.heroTaglines.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-amber-600/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            
            {/* Academic Track Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-amber-500/30 backdrop-blur-md w-fit shadow-[0_0_20px_rgba(245,158,11,0.15)]"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
              </span>
              <span className="text-xs font-mono text-amber-300 font-medium">
                {personalInfo.institution} • {personalInfo.academicYear}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                Hi, I'm{' '}
                <span className="font-heading italic font-normal text-gold-gradient inline-block hover:scale-[1.02] transition-transform">
                  Piyush Rathour
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl md:text-2xl font-medium text-neutral-300">
                {personalInfo.roleTitle}
              </p>
            </motion.div>

            {/* Animated Typing/Cycling Interest Highlight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-2.5 text-sm sm:text-base font-mono py-1 px-3.5 bg-neutral-950/80 border border-white/10 rounded-xl w-fit"
            >
              <Terminal className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="text-neutral-400">Specializing in:</span>
              <motion.span
                key={currentTaglineIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="text-amber-300 font-semibold tracking-wide"
              >
                {personalInfo.heroTaglines[currentTaglineIndex]}
              </motion.span>
            </motion.div>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl font-light"
            >
              {personalInfo.heroSummary}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              {/* Explore My Work Button */}
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-neutral-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all duration-300 shadow-[0_0_30px_rgba(245,158,11,0.35)] hover:shadow-[0_0_40px_rgba(245,158,11,0.55)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 text-neutral-950 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Contact Me Button */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-neutral-200 hover:text-white bg-neutral-900/80 hover:bg-neutral-800/90 border border-white/10 hover:border-amber-500/40 transition-all duration-300 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send className="w-4 h-4 text-amber-400" />
                <span>Contact Me</span>
              </a>

              {/* Direct GitHub Profile Link */}
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-mono text-xs text-neutral-400 hover:text-white bg-neutral-950/60 hover:bg-neutral-900 border border-white/5 hover:border-white/20 transition-all duration-200"
                title="View GitHub Profile"
              >
                <GithubIcon className="w-4 h-4 text-amber-400" />
                <span>@Rathor-piyush8116</span>
              </a>
            </motion.div>

            {/* Quick Tech Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-4 flex items-center gap-4 text-xs text-neutral-400"
            >
              <span className="text-neutral-500 font-mono text-[11px] uppercase tracking-wider">
                Core Stack:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { name: 'JavaScript', icon: Code2 },
                  { name: 'React', icon: Layers },
                  { name: 'Python', icon: Terminal },
                  { name: 'Git & S&AI', icon: Sparkles }
                ].map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-neutral-900/60 border border-white/5 text-neutral-300 text-[11px]"
                  >
                    <item.icon className="w-3 h-3 text-amber-400" />
                    {item.name}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Column: 3D Developer-Themed Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Card Frame holding the 3D Canvas */}
            <div className="w-full relative rounded-3xl p-1 bg-gradient-to-b from-amber-500/20 via-white/5 to-transparent shadow-2xl">
              <div className="relative rounded-[22px] bg-neutral-950/80 backdrop-blur-xl border border-white/10 overflow-hidden">
                
                {/* 3D Visual */}
                <ThreeVisual />

                {/* Floating Tech Chips positioned around the 3D element */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-6 left-6 px-3 py-1.5 rounded-xl bg-neutral-900/90 border border-amber-500/30 backdrop-blur-md shadow-lg flex items-center gap-2"
                >
                  <Code2 className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-mono text-neutral-200">React & Three.js</span>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute bottom-12 right-6 px-3 py-1.5 rounded-xl bg-neutral-900/90 border border-amber-500/30 backdrop-blur-md shadow-lg flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-mono text-neutral-200">S&AI Verified Track</span>
                </motion.div>

              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-1 text-neutral-500 hover:text-amber-400 transition-colors group"
            aria-label="Scroll to About section"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase">Explore</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-amber-400 group-hover:text-amber-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
