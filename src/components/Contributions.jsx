import React from 'react';
import { motion } from 'framer-motion';
import {
  GitPullRequest,
  ExternalLink,
  Sparkles,
  FolderGit2,
  AlertCircle
} from 'lucide-react';
import { saiContributions, personalInfo } from '../data/portfolioData';

export default function Contributions() {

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
            <span className="font-semibold">Section 4 • Open-Source Contributions (3 Marks Evaluation)</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            My{' '}
            <span className="font-heading italic font-normal text-gold-gradient">
              Contributions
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
            <div className="md:col-span-5">
              <div className="p-4 rounded-2xl bg-neutral-950/70 border border-white/10 flex flex-col justify-between h-full">
                <div className="text-xs font-mono text-neutral-400 flex items-center gap-1.5">
                  <GitPullRequest className="w-3.5 h-3.5 text-amber-400" />
                  Verified PRs
                </div>
                <div className="text-3xl font-bold text-amber-400 font-syne mt-2">
                  {saiContributions.pullRequests.length}
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">Peer Reviewed & Merged</div>
              </div>
            </div>

          </div>
        </motion.div>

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
