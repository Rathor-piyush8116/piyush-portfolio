import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GitPullRequest,
  GitMerge,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  FileCode,
  Sparkles,
  ShieldCheck,
  FolderGit2,
  Layers,
  Clock,
  PlusCircle,
  AlertCircle
} from 'lucide-react';
import { saiContributions, personalInfo } from '../data/portfolioData';

export default function Contributions() {
  // Keep track of which PR card is expanded
  const [expandedPrs, setExpandedPrs] = useState({ 'pr-01': true });

  const toggleExpand = (id) => {
    setExpandedPrs((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="contributions" className="py-24 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-amber-500/8 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-400/15 to-amber-600/20 border border-amber-500/40 text-amber-300 text-xs font-mono shadow-[0_0_20px_rgba(245,158,11,0.2)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="font-semibold">Section 4 • S&AI Open-Source Contributions (3 Marks Evaluation)</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            S&AI Contribution{' '}
            <span className="font-heading italic font-normal text-gold-gradient">
              Dashboard
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-neutral-400 text-sm sm:text-base font-light"
          >
            Verified pull requests submitted to the Newton School of Technology (NST) Software & Artificial Intelligence (S&AI) Projects repository with full technical rationales and code modification logs.
          </motion.p>
        </div>

        {/* Dashboard Stat Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-6 sm:p-8 border border-amber-500/30 bg-gradient-to-br from-neutral-900/95 via-neutral-900/80 to-amber-950/20 mb-12 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle gold top border line */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Repository Identity */}
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                  <FolderGit2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                    Target Academic Repository
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                    <span>{saiContributions.repositoryName}</span>
                    <span className="text-xs font-mono font-normal px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Verified Track
                    </span>
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                {saiContributions.contributionSummary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={saiContributions.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono text-neutral-950 bg-gradient-to-r from-amber-400 to-amber-500 font-semibold hover:from-amber-300 hover:to-amber-400 transition-all shadow-md shadow-amber-500/20"
                >
                  <FolderGit2 className="w-4 h-4 text-neutral-950" />
                  <span>View Repository on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <span className="text-xs font-mono text-neutral-400">
                  Target Org: <strong className="text-neutral-200">{saiContributions.repositoryOwner}</strong>
                </span>
              </div>
            </div>

            {/* Right: Key Evaluation Metrics */}
            <div className="md:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-neutral-950/70 border border-white/10 flex flex-col justify-between">
                <div className="text-xs font-mono text-neutral-400 flex items-center gap-1.5">
                  <GitPullRequest className="w-3.5 h-3.5 text-amber-400" />
                  Verified PRs
                </div>
                <div className="text-3xl font-bold text-amber-400 font-syne mt-2">
                  {saiContributions.pullRequests.length}
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">Peer Reviewed & Merged</div>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-950/70 border border-white/10 flex flex-col justify-between">
                <div className="text-xs font-mono text-neutral-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Evaluation Weight
                </div>
                <div className="text-3xl font-bold text-emerald-400 font-syne mt-2">
                  {saiContributions.evaluationWeight}
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">NST Portfolio Criteria</div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Pull Requests Showcase List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <GitMerge className="w-5 h-5 text-amber-400" />
              <span>Verified Pull Request Contributions</span>
            </h3>
            <span className="text-xs font-mono text-neutral-400">
              Showing {saiContributions.pullRequests.length} of {saiContributions.pullRequests.length} verified submissions
            </span>
          </div>

          {saiContributions.pullRequests.map((pr, index) => {
            const isExpanded = !!expandedPrs[pr.id];

            return (
              <motion.div
                key={pr.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-2xl border border-white/10 hover:border-amber-500/40 overflow-hidden transition-all duration-300"
              >
                {/* PR Main Header Card */}
                <div className="p-6 sm:p-7">
                  
                  {/* Top Badges & Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      {/* Task ID Badge */}
                      <span className="px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold tracking-wide">
                        {pr.taskId}
                      </span>

                      {/* PR Number */}
                      <span className="text-xs font-mono text-neutral-400">
                        {pr.prNumber}
                      </span>

                      {/* Status */}
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        {pr.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-neutral-500" />
                        {pr.mergeDate}
                      </span>
                      <span className="hidden sm:inline-block">
                        Branch: <code className="text-amber-300/90">{pr.branch}</code>
                      </span>
                    </div>
                  </div>

                  {/* PR Title */}
                  <h4 className="text-lg sm:text-xl font-bold text-white hover:text-amber-300 transition-colors">
                    {pr.title}
                  </h4>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {pr.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md bg-neutral-900 border border-white/5 text-[11px] font-mono text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Code Modification Summary */}
                  <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 space-y-2">
                      <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                        Code Modifications Summary:
                      </div>
                      <p className="text-sm text-neutral-300 leading-relaxed font-light">
                        {pr.codeModifications}
                      </p>
                    </div>

                    {/* Stats & Actions */}
                    <div className="lg:col-span-4 flex flex-col justify-between items-start lg:items-end gap-3">
                      <div className="flex items-center gap-3 text-xs font-mono">
                        <span className="text-emerald-400">+{pr.additions}</span>
                        <span className="text-rose-400">-{pr.deletions}</span>
                        <span className="text-neutral-500">•</span>
                        <span className="text-neutral-400">{pr.filesChangedCount} files changed</span>
                      </div>

                      <div className="flex items-center gap-2 w-full lg:w-auto">
                        {/* Direct GitHub PR Link (Mandatory Requirement) */}
                        <a
                          href={pr.directPrUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono text-neutral-200 bg-neutral-900 hover:bg-neutral-800 border border-white/10 hover:border-amber-500/40 transition-colors"
                          title="Open GitHub PR in new tab"
                        >
                          <GitPullRequest className="w-3.5 h-3.5 text-amber-400" />
                          <span>View on GitHub</span>
                          <ExternalLink className="w-3 h-3 text-neutral-500" />
                        </a>

                        {/* Expand Rationale Button */}
                        <button
                          onClick={() => toggleExpand(pr.id)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-amber-300 hover:text-amber-200 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 transition-colors cursor-pointer"
                          aria-label="Toggle technical rationale"
                        >
                          <span>{isExpanded ? 'Hide Details' : 'View Rationale'}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Expandable Technical Rationale & Files Drawer */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-white/10 bg-neutral-950/80 px-6 sm:px-7 py-5 space-y-4"
                    >
                      {/* Technical Rationale (Mandatory Academic Requirement) */}
                      <div className="space-y-1.5">
                        <div className="text-xs font-mono text-amber-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                          <Sparkles className="w-3.5 h-3.5" />
                          Technical Rationale & Architectural Justification:
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light bg-neutral-900/60 p-3.5 rounded-xl border border-white/5">
                          {pr.technicalRationale}
                        </p>
                      </div>

                      {/* Modified Files List */}
                      <div className="space-y-1.5">
                        <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                          <FileCode className="w-3.5 h-3.5 text-neutral-500" />
                          Primary Modified Files in this Pull Request:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {pr.keyFiles.map((file, fIdx) => (
                            <div
                              key={fIdx}
                              className="px-3 py-2 rounded-lg bg-neutral-900/40 border border-white/5 font-mono text-xs text-neutral-300 flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                              <span className="truncate">{file}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

        {/* Academic Contribution Notice & Editing Instructions */}
        <div className="mt-12 p-6 rounded-2xl glass-card border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                Academic Integrity & Verification Standards
              </div>
              <div className="text-xs text-neutral-400 mt-0.5 font-light">
                Contributions are verified against NST S&AI course requirements. To append additional verified pull requests, simply update <code className="text-amber-300 font-mono">src/data/portfolioData.js</code>.
              </div>
            </div>
          </div>

          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono text-neutral-200 bg-neutral-900 hover:bg-neutral-800 border border-white/10 shrink-0"
          >
            <span>GitHub PR Feed</span>
            <ExternalLink className="w-3 h-3 text-neutral-500" />
          </a>
        </div>

      </div>
    </section>
  );
}
