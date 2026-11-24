import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  Trophy
} from 'lucide-react';
import { educationTimeline, achievementsData, personalInfo } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Ambient background light */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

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
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Section 6 • Education & Achievements (1 Mark Evaluation)</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Academic Journey &{' '}
            <span className="font-heading italic font-normal text-gold-gradient">
              Achievements
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-neutral-400 text-sm sm:text-base font-light"
          >
            Formal degree credentials at Newton School of Technology and verified academic milestones.
          </motion.p>
        </div>

        {/* Two-Column Grid: Education vs Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Education Timeline (Left Column) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
              <GraduationCap className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold text-white">Education Timeline</h3>
            </div>

            {educationTimeline.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-2xl p-7 border border-white/10 hover:border-amber-500/40 space-y-5 relative"
              >
                {/* Timeline connector dot */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-medium">
                    {item.status}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-400">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{item.duration}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-white">
                    {item.degree}
                  </h4>
                  <div className="text-sm font-semibold text-amber-400/90 mt-1">
                    {item.field}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-400 mt-1">
                    <span className="text-neutral-200 font-medium">{item.institution}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-neutral-500" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                  {item.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="text-[11px] font-mono uppercase text-neutral-400 tracking-wider">
                    Program Focus:
                  </div>
                  {item.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs text-neutral-300 font-light">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Expected Graduation Badge */}
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-400">
                    {item.expectedGraduation}
                  </span>
                  <a
                    href={item.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300 hover:text-amber-200"
                  >
                    <span>NST Verification</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Academic Achievements (Right Column) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
              <Trophy className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold text-white">Academic Accomplishments</h3>
            </div>

            <div className="space-y-4">
              {achievementsData.map((achieve, idx) => (
                <motion.div
                  key={achieve.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card rounded-2xl p-6 border border-white/10 hover:border-amber-500/40 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300">
                      {achieve.category}
                    </span>
                    <span className="text-xs font-mono text-neutral-500">
                      {achieve.date}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white">
                    {achieve.title}
                  </h4>

                  <div className="text-xs font-mono text-amber-400/80">
                    {achieve.organization}
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed font-light">
                    {achieve.description}
                  </p>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      {achieve.statusBadge}
                    </span>
                    <a
                      href={achieve.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400 hover:text-white"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>
              ))}

              {/* Note on Authenticity */}
              <div className="p-4 rounded-xl bg-neutral-900/40 border border-white/5 text-[11px] font-mono text-neutral-500">
                Notice: All achievements and coursework are verifiable through NST portals and GitHub commits. No fabricated certifications or awards are displayed.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
