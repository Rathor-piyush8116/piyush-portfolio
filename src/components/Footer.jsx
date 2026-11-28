import React from 'react';
import { ArrowUp, Mail, Heart, Sparkles, GraduationCap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo, navItems } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-white/10 bg-neutral-950/80 backdrop-blur-md pt-16 pb-12 relative z-10 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 items-start">
          
          {/* Brand & Academic Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-heading italic font-bold text-base">
                PR
              </div>
              <div>
                <span className="text-base font-bold text-white block">
                  {personalInfo.name}
                </span>
                <span className="text-xs font-mono text-amber-400 flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Newton School of Technology
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-400 font-light max-w-sm leading-relaxed">
              Academic & Developer Portfolio submitted for the NST S&AI (Software & Artificial Intelligence) Project Evaluation. Designed for performance, accessibility, and verifiable open-source engineering.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-neutral-900 border border-white/10 text-neutral-300 hover:text-amber-400 hover:border-amber-500/30 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-neutral-900 border border-white/10 text-neutral-300 hover:text-amber-400 hover:border-amber-500/30 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl bg-neutral-900 border border-white/10 text-neutral-300 hover:text-amber-400 hover:border-amber-500/30 transition-colors"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
              Evaluation Sections
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-neutral-400 hover:text-amber-300 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Back to Top & Academic Submission Stamp */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end space-y-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-white/10 hover:border-amber-500/40 text-xs font-mono text-amber-300 transition-all cursor-pointer shadow-sm group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <div className="text-left md:text-right text-[11px] font-mono text-neutral-500">
              <div>NST Academic Year: {personalInfo.academicYear}</div>
              <div className="text-amber-400/80 mt-1">10 Marks Evaluation Track</div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Evaluation Notice */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © {new Date().getFullYear()} {personalInfo.name} • Newton School of Technology (NST)
          </div>

          <div className="flex items-center gap-1.5 text-neutral-400">
            <span>Built with React, Vite, Three.js & Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
