import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  Code2,
  GitPullRequest,
  CheckCircle2,
  Compass,
  ArrowUpRight,
  BookOpen
} from 'lucide-react';
import { aboutMeData, personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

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
            <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
            <span>Section 2 • Academic Profile (1 Mark Evaluation)</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            About{' '}
            <span className="font-heading italic font-normal text-gold-gradient">
              Me
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-neutral-400 text-sm sm:text-base font-light"
          >
            Academic background, technical focus, and career objectives at Newton School of Technology.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Academic Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between glass-card rounded-3xl p-8 sm:p-10 relative"
          >
            {/* Top decorative accent */}
            <div className="absolute top-0 right-10 w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  Academic Introduction
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-neutral-900 border border-white/10 text-neutral-300">
                  {personalInfo.degree}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                {aboutMeData.title}
              </h3>

              {/* 3-5 Sentence Professional Introduction */}
              <div className="space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
                {aboutMeData.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-neutral-300/90">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Bottom Key Strengths */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">NST Undergraduate</div>
                  <div className="text-[11px] text-neutral-400">First Year CSE Track</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <GitPullRequest className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Open Source</div>
                  <div className="text-[11px] text-neutral-400">S&AI Verified PRs</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Career Vision</div>
                  <div className="text-[11px] text-neutral-400">Distributed Systems</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Academic Credential Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {aboutMeData.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-5 border border-white/10 hover:border-amber-500/40 transition-all duration-300"
                >
                  <div className="text-xs font-mono text-neutral-400 mb-1">{stat.label}</div>
                  <div className="text-2xl sm:text-3xl font-bold text-amber-400 font-syne">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-neutral-400 mt-1 font-light">
                    {stat.subtext}
                  </div>
                </div>
              ))}
            </div>

            {/* Academic Track Verification Box */}
            <div className="glass-card rounded-2xl p-6 border border-amber-500/30 bg-gradient-to-br from-neutral-900/90 via-neutral-900/70 to-amber-950/20 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                    Academic Track Verification
                  </span>
                </div>
                <span className="text-[11px] font-mono text-neutral-400">NST • 2024-2028</span>
              </div>

              <div className="space-y-2 text-xs text-neutral-300 leading-relaxed font-light">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Enrolled: Newton School of Technology (NST)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Coursework: B.Tech Computer Science and Engineering</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>S&AI Open-Source Submission Repository Active</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-mono text-neutral-400">GitHub Profile:</span>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-amber-300 hover:text-amber-200 flex items-center gap-1 group"
                >
                  <span>@Rathor-piyush8116</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
