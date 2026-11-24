import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderGit2,
  ExternalLink,
  BookOpen,
  Sparkles,
  Layers,
  Code,
  CheckCircle2,
  Terminal,
  Cpu
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { projectsData, personalInfo } from '../data/portfolioData';

export default function Projects() {
  const [activeTabMap, setActiveTabMap] = useState({});

  const setTab = (projectId, tabName) => {
    setActiveTabMap((prev) => ({
      ...prev,
      [projectId]: tabName
    }));
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono"
          >
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <span>Section 5 • Featured Projects (2.5 Marks Evaluation)</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Engineering{' '}
            <span className="font-heading italic font-normal text-gold-gradient">
              Showcase
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-neutral-400 text-sm sm:text-base font-light"
          >
            Full-stack and algorithmic systems featuring detailed architecture breakdowns, individual contributions, and documentation links.
          </motion.p>
        </div>

        {/* Large Project Cards */}
        <div className="space-y-12">
          {projectsData.map((project, idx) => {
            const currentTab = activeTabMap[project.id] || 'overview';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-card rounded-3xl border border-white/10 hover:border-amber-500/40 overflow-hidden transition-all duration-300 shadow-2xl relative group"
              >
                {/* Decorative gold accent header bar */}
                <div className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-80" />

                <div className="p-7 sm:p-10 space-y-8">
                  
                  {/* Top Bar: Category, Name & Action Links */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-white/10 pb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-neutral-900 border border-white/10 text-neutral-300">
                            Academic Showcase
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-amber-300 transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    {/* Working Action Links (GitHub, Docs, Live Demo) */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      {/* GitHub Repo Link */}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono text-neutral-200 bg-neutral-900 hover:bg-neutral-800 border border-white/10 hover:border-amber-500/40 transition-colors shadow-sm"
                        title="View GitHub Repository"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-amber-400" />
                        <span>Source Code</span>
                        <ExternalLink className="w-3 h-3 text-neutral-500" />
                      </a>

                      {/* Documentation Link */}
                      <a
                        href={project.documentationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono text-neutral-200 bg-neutral-900 hover:bg-neutral-800 border border-white/10 hover:border-amber-500/40 transition-colors shadow-sm"
                        title="View Project Documentation"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                        <span>Documentation</span>
                        <ExternalLink className="w-3 h-3 text-neutral-500" />
                      </a>

                      {/* Live Demo Link */}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono text-neutral-950 font-semibold bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-md shadow-amber-500/20"
                          title="Open Live Deployment"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-neutral-950" />
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3 text-neutral-950" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Tab Navigation for Detailed Sections */}
                  <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                    {[
                      { id: 'overview', label: 'Problem & Solution' },
                      { id: 'contribution', label: 'Individual Contribution' },
                      { id: 'highlights', label: 'Key Architecture Highlights' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setTab(project.id, tab.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                          currentTab === tab.id
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content Display */}
                  <div className="min-h-[140px]">
                    {currentTab === 'overview' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* 1. Problem Statement */}
                        <div className="space-y-2 p-5 rounded-2xl bg-neutral-950/60 border border-white/5">
                          <div className="text-xs font-mono text-rose-300 uppercase tracking-wider flex items-center gap-2 font-semibold">
                            <span className="w-2 h-2 rounded-full bg-rose-400" />
                            1. Problem Statement
                          </div>
                          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                            {project.problemStatement}
                          </p>
                        </div>

                        {/* 2. Solution & Architecture */}
                        <div className="space-y-2 p-5 rounded-2xl bg-neutral-950/60 border border-white/5">
                          <div className="text-xs font-mono text-emerald-300 uppercase tracking-wider flex items-center gap-2 font-semibold">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            2. Solution & Architecture
                          </div>
                          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                            {project.solutionAndArchitecture}
                          </p>
                        </div>
                      </div>
                    )}

                    {currentTab === 'contribution' && (
                      <div className="p-5 rounded-2xl bg-neutral-950/60 border border-amber-500/20 space-y-3">
                        <div className="text-xs font-mono text-amber-300 uppercase tracking-wider flex items-center gap-2 font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-amber-400" />
                          Individual Contribution & Personal Implementation
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-light">
                          {project.individualContribution}
                        </p>
                      </div>
                    )}

                    {currentTab === 'highlights' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.highlights.map((item, hIdx) => (
                          <div
                            key={hIdx}
                            className="p-3.5 rounded-xl bg-neutral-950/60 border border-white/5 flex items-start gap-2.5 text-xs text-neutral-300 font-light"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Technology Stack Badges */}
                  <div className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-neutral-500 mr-2">
                      Tech Stack:
                    </span>
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-lg bg-neutral-900 border border-white/10 text-xs font-mono text-amber-300/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
