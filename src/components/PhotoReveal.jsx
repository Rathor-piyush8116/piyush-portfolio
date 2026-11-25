import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Shield, Terminal, Flame } from 'lucide-react';

export default function PhotoReveal() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isSweeping, setIsSweeping] = useState(false);
  const canvasRef = useRef(null);

  // Trigger light sweep animation when revealed
  const handleReveal = () => {
    setIsRevealed(true);
    setIsSweeping(true);
    setTimeout(() => setIsSweeping(false), 1800);
  };

  const handleReplay = () => {
    setIsRevealed(false);
    setIsSweeping(false);
  };

  // Cinematic golden dust particles floating continuously
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // 45 golden ember particles
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.8,
      speedY: Math.random() * 0.45 + 0.15,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.6 + 0.2,
      fadeSpeed: Math.random() * 0.01 + 0.005,
      color: Math.random() > 0.4 ? 'rgba(245, 158, 11,' : 'rgba(253, 230, 138,'
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.opacity += p.fadeSpeed;
        if (p.opacity > 0.85 || p.opacity < 0.15) {
          p.fadeSpeed = -p.fadeSpeed;
        }
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${Math.max(0, p.opacity)})`;
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = p.size > 1.8 ? 8 : 4;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[420px] mx-auto select-none">
      {/* Outer ambient golden atmospheric glow */}
      <div className="absolute -inset-6 bg-gradient-to-tr from-amber-500/15 via-amber-400/8 to-transparent rounded-[36px] blur-3xl pointer-events-none -z-10" />

      {/* Premium Rectangular Portrait Frame */}
      <div className="relative rounded-[28px] p-1 bg-gradient-to-b from-amber-500/40 via-neutral-800/60 to-amber-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
        <div className="relative aspect-[4/5] w-full rounded-[24px] bg-[#050508] overflow-hidden border border-white/10 flex items-center justify-center">
          
          {/* 1. Base Layer: Deep Charcoal & Black Color-Graded Portrait */}
          <motion.div
            initial={false}
            animate={{
              opacity: isRevealed ? 1 : 0.05,
              filter: isRevealed
                ? 'blur(0px) brightness(0.72) contrast(1.28) saturate(0.55)'
                : 'blur(30px) brightness(0.08) contrast(1.1) saturate(0.2)',
              scale: isRevealed ? 1 : 1.06
            }}
            transition={{
              duration: 1.4,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src="/images/piyush-new.jpg"
              alt="Piyush Rathour | Developer"
              className="w-full h-full object-cover object-top"
            />
          </motion.div>

          {/* 2. Heavy Cinematic Vignette: Submerges background in almost pure obsidian black */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background:
                'radial-gradient(circle at 50% 36%, transparent 22%, rgba(5, 5, 8, 0.45) 45%, rgba(5, 5, 8, 0.88) 72%, #050508 100%)'
            }}
          />

          {/* 3. Subtle Muted Golden Rim & Shoulder Lighting Overlay */}
          <div
            className="absolute inset-0 pointer-events-none z-10 mix-blend-screen opacity-70"
            style={{
              background:
                'radial-gradient(ellipse at 50% 28%, rgba(245, 158, 11, 0.16) 0%, rgba(217, 119, 6, 0.06) 45%, transparent 75%)'
            }}
          />

          {/* 4. Bottom Shadow Gradation: Ensures dramatic cinematic fade toward base */}
          <div
            className="absolute inset-x-0 bottom-0 h-40 pointer-events-none z-10"
            style={{
              background:
                'linear-gradient(to top, #050508 0%, rgba(5, 5, 8, 0.9) 35%, rgba(5, 5, 8, 0.4) 70%, transparent 100%)'
            }}
          />

          {/* 5. Golden Light Sweep Animation (Triggers on Reveal) */}
          <AnimatePresence>
            {isSweeping && (
              <motion.div
                initial={{ x: '-150%', opacity: 0 }}
                animate={{ x: '180%', opacity: [0, 0.85, 0.85, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0 z-20 pointer-events-none skew-x-[-22deg]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(245, 158, 11, 0) 30%, rgba(254, 240, 138, 0.5) 50%, rgba(245, 158, 11, 0.35) 60%, transparent 80%)',
                  mixBlendMode: 'color-dodge'
                }}
              />
            )}
          </AnimatePresence>

          {/* 6. Floating Golden Dust Particles Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-20"
          />

          {/* 7. Initial Concealed Darkness & Silhouette Mask */}
          <AnimatePresence>
            {!isRevealed && (
              <motion.div
                key="shadow-mask"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-gradient-to-b from-[#050508]/95 via-[#080811]/98 to-[#050508] px-6 text-center"
              >
                {/* Mysterious Dark Silhouette Graphic */}
                <div className="relative mb-6">
                  {/* Outer pulsating amber corona */}
                  <div className="w-36 h-36 rounded-full border border-amber-500/20 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.06, 1], opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-28 h-28 rounded-full bg-gradient-to-b from-amber-500/10 via-neutral-900/90 to-neutral-950 border border-amber-500/30 flex items-center justify-center shadow-[0_0_35px_rgba(245,158,11,0.18)]"
                    >
                      {/* Stylized Silhouette Contour */}
                      <svg
                        className="w-14 h-14 text-neutral-600/70"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Pulsing Ember Beacon */}
                  <span className="absolute top-2 right-2 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
                  </span>
                </div>

                {/* Atmosphere Tag */}
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-400/90 mb-1">
                  Developer Identity Encrypted
                </span>
                <h4 className="text-lg font-bold text-white tracking-wide mb-6 font-heading italic">
                  Piyush Rathour
                </h4>

                {/* Primary Action Button: "Reveal Who I Am" */}
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleReveal}
                  className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-xs tracking-wider uppercase text-neutral-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-[0_0_30px_rgba(245,158,11,0.45)] hover:shadow-[0_0_45px_rgba(245,158,11,0.7)] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-neutral-950 animate-pulse" />
                  <span>Meet The Developer</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 8. Cinematic Portrait Vignette Border */}
          <div className="absolute inset-0 pointer-events-none z-30 border border-white/5 rounded-[24px] shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]" />

          {/* 9. Revealed HUD Badge & Replay Trigger */}
          <AnimatePresence>
            {isRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute inset-x-3 bottom-3 z-30 p-3 rounded-xl bg-neutral-950/80 backdrop-blur-md border border-amber-500/30 flex items-center justify-between shadow-2xl"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white tracking-wide truncate block">
                      Piyush Rathour | Developer
                    </span>
                    <span className="text-[10px] font-mono text-amber-400/90 truncate block">
                      Newton School of Technology (NST)
                    </span>
                  </div>
                </div>

                {/* Replay Option */}
                <button
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-mono text-neutral-300 hover:text-white bg-neutral-900/90 hover:bg-neutral-800 border border-white/10 hover:border-amber-500/40 transition-colors shrink-0 cursor-pointer"
                  title="Conceal portrait and replay reveal animation"
                >
                  <RotateCcw className="w-3 h-3 text-amber-400" />
                  <span>Replay</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
