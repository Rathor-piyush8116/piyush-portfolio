import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 350);
          return 100;
        }
        return prev + 5;
      });
    }, 28);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050508] text-white"
    >
      {/* Glowing Ambient Core */}
      <div className="absolute w-72 h-72 rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />

      {/* Monogram Box */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-neutral-900 border border-amber-500/40 shadow-[0_0_35px_rgba(245,158,11,0.25)] mb-8"
      >
        <span className="font-heading italic font-bold text-3xl text-gold-gradient">
          PR
        </span>
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 animate-ping" />
      </motion.div>

      {/* Name & Academic Track */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-center space-y-1 mb-8"
      >
        <h2 className="text-xl font-bold tracking-wider text-white">
          PIYUSH RATHOUR
        </h2>
        <p className="text-xs font-mono text-amber-400/90 tracking-widest uppercase">
          NST S&AI Academic Portfolio
        </p>
      </motion.div>

      {/* Progress Bar Container */}
      <div className="w-56 h-1 bg-neutral-900 rounded-full overflow-hidden border border-white/5 relative">
        <motion.div
          className="h-full bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="text-[11px] font-mono text-neutral-500 mt-3">
        Loading experience • {progress}%
      </div>
    </motion.div>
  );
}
