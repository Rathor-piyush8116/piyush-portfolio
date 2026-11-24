import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Eye, RotateCcw, User, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function PhotoReveal() {
  const [isRevealed, setIsRevealed] = useState(false);
  const canvasRef = useRef(null);

  // Subtle golden ambient particles floating around the portrait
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

    const particles = Array.from({ length: 32 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 1,
      speedY: Math.random() * 0.4 + 0.15,
      speedX: (Math.random() - 0.5) * 0.25,
      opacity: Math.random() * 0.5 + 0.2,
      fadeSpeed: Math.random() * 0.008 + 0.004
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.opacity += p.fadeSpeed;
        if (p.opacity > 0.75 || p.opacity < 0.15) {
          p.fadeSpeed = -p.fadeSpeed;
        }
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 158, 11, ${Math.max(0, p.opacity)})`;
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 6;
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
    <div className="relative w-full max-w-[420px] mx-auto">
      {/* Outer ambient golden backlight glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/20 via-amber-400/10 to-transparent rounded-[32px] blur-2xl pointer-events-none -z-10" />

      {/* Premium Rectangular Portrait Frame */}
      <div className="relative rounded-[26px] p-1 bg-gradient-to-b from-amber-500/40 via-amber-400/20 to-neutral-800/40 shadow-2xl shadow-black/80">
        <div className="relative aspect-[4/5] w-full rounded-[22px] bg-neutral-950 overflow-hidden border border-white/10 flex items-center justify-center">
          
          {/* Ambient Canvas Particles */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-20"
          />

          {/* Actual Photograph with Cinematic Dissolve & Blur-to-Focus */}
          <motion.img
            src="/images/piyush.jpg"
            alt="Piyush Rathour | Developer"
            initial={false}
            animate={{
              opacity: isRevealed ? 1 : 0,
              filter: isRevealed
                ? 'blur(0px) brightness(1)'
                : 'blur(24px) brightness(0.2)',
              scale: isRevealed ? 1 : 1.08
            }}
            transition={{
              duration: 1.3,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="absolute inset-0 w-full h-full object-cover object-top select-none pointer-events-none"
          />

          {/* Mysterious Silhouette Layer (Shown when hidden) */}
          <AnimatePresence>
            {!isRevealed && (
              <motion.div
                key="silhouette"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.8 } }}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-b from-neutral-950/90 via-[#0a0a12]/95 to-neutral-950 px-6 text-center select-none"
              >
                {/* Silhouette Graphic */}
                <div className="relative mb-6">
                  {/* Subtle golden rings */}
                  <div className="w-36 h-36 rounded-full border border-amber-500/25 flex items-center justify-center animate-pulse">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-b from-neutral-900 to-neutral-950 border border-amber-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                      <User className="w-14 h-14 text-neutral-600" />
                    </div>
                  </div>
                  {/* Glowing accent dot */}
                  <span className="absolute top-2 right-2 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
                  </span>
                </div>

                {/* Teaser Title */}
                <h4 className="text-base font-semibold text-white tracking-wide mb-1 font-heading italic">
                  Identity Shielded
                </h4>
                <p className="text-xs font-mono text-neutral-400 mb-6 max-w-[240px]">
                  B.Tech CSE Student • NST
                </p>

                {/* Interactive Reveal Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setIsRevealed(true)}
                  className="group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-semibold text-xs tracking-wider uppercase text-neutral-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:shadow-[0_0_35px_rgba(245,158,11,0.65)] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-neutral-950 animate-pulse" />
                  <span>Reveal Who I Am</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Vignette & Corner Borders */}
          <div className="absolute inset-0 pointer-events-none z-20 border border-white/5 rounded-[22px] shadow-inner" />

          {/* Revealed Bottom Status Overlay */}
          <AnimatePresence>
            {isRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute inset-x-3 bottom-3 z-30 p-3 rounded-xl bg-neutral-950/85 backdrop-blur-md border border-amber-500/30 flex items-center justify-between shadow-xl"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white tracking-wide truncate block">
                      Piyush Rathour | Developer
                    </span>
                    <span className="text-[10px] font-mono text-amber-400/90 truncate block">
                      Newton School of Technology
                    </span>
                  </div>
                </div>

                {/* Replay Option */}
                <button
                  onClick={() => setIsRevealed(false)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-mono text-neutral-300 hover:text-white bg-neutral-900 hover:bg-neutral-800 border border-white/10 hover:border-amber-500/40 transition-colors shrink-0 cursor-pointer"
                  title="Hide portrait and replay reveal animation"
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
