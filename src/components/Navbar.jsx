import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ExternalLink,
  Sparkles,
  GraduationCap,
  Code2
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { personalInfo, navItems } from '../data/portfolioData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Determine active section
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-3 shadow-2xl shadow-black/80'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="#hero"
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 via-neutral-900 to-amber-600/30 border border-amber-500/30 group-hover:border-amber-400 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all duration-300">
                <span className="font-heading italic font-bold text-lg text-amber-400 group-hover:text-amber-300">
                  PR
                </span>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold tracking-wide text-neutral-100 group-hover:text-amber-300 transition-colors">
                  {personalInfo.name}
                </span>
                <span className="text-[10px] font-mono text-amber-400/80 flex items-center gap-1">
                  <GraduationCap className="w-3 h-3 text-amber-400" />
                  NST B.Tech CSE
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-neutral-900/60 border border-white/5 backdrop-blur-md px-3 py-1.5 rounded-full shadow-inner">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative px-3.5 py-1.5 text-xs font-medium transition-all duration-200 rounded-full ${
                      item.highlight
                        ? 'text-amber-300 hover:text-amber-200 font-semibold'
                        : isActive
                        ? 'text-white'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navPill"
                        className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-amber-400/20 to-amber-600/20 border border-amber-500/30 rounded-full -z-10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {item.highlight ? (
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                        {item.label}
                        <span className="px-1.5 py-0.2 text-[9px] font-mono bg-amber-500/20 border border-amber-400/30 rounded text-amber-300">
                          3M
                        </span>
                      </span>
                    ) : (
                      item.label
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Actions & External Social Links */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-900/70 hover:bg-neutral-800 border border-white/10 hover:border-amber-500/30 rounded-xl transition-all duration-200 shadow-sm"
                title="View Piyush Rathour on GitHub"
              >
                <GithubIcon className="w-4 h-4 text-amber-400" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-neutral-500" />
              </a>

              <a
                href="#contact"
                className="px-4 py-2 text-xs font-semibold text-neutral-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl transition-all duration-200 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 hover:scale-[1.02] active:scale-[0.98]"
              >
                Get In Touch
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-neutral-300 hover:text-amber-400 bg-neutral-900/80 border border-white/10 rounded-lg"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-neutral-200 hover:text-amber-400 bg-neutral-900/80 border border-white/10 rounded-lg focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-18 z-40 lg:hidden px-4"
          >
            <div className="glass-card rounded-2xl p-5 border border-amber-500/20 shadow-2xl shadow-black">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      item.highlight
                        ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                        : 'text-neutral-300 hover:text-white hover:bg-neutral-800/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.highlight && (
                      <span className="px-2 py-0.5 text-[10px] font-mono bg-amber-500/20 rounded text-amber-300 border border-amber-500/30">
                        3 Marks Evaluation
                      </span>
                    )}
                  </a>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-mono text-neutral-200 bg-neutral-800/80 rounded-xl border border-white/10"
                >
                  <GithubIcon className="w-4 h-4 text-amber-400" />
                  GitHub Profile
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 flex items-center justify-center py-2.5 text-xs font-semibold text-neutral-950 bg-gradient-to-r from-amber-400 to-amber-500 rounded-xl"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
