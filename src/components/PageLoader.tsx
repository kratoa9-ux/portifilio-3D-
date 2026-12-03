import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CREATOR_PROFILE } from '../data/portfolioData';
import { calculateLoaderProgress } from '../utils/portfolioMath';

export interface PageLoaderProps {
  onComplete: () => void;
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let assetReady = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Preload primary Hero portrait so staggered reveal renders crisp with zero pop-in
    const preload = new Image();
    const markReady = () => {
      assetReady = true;
    };
    preload.onload = () => {
      if (typeof preload.decode === 'function') {
        preload.decode().then(markReady).catch(markReady);
      } else {
        markReady();
      }
    };
    preload.onerror = markReady;
    preload.src = CREATOR_PROFILE.portraitUrl;
    if (preload.complete) {
      markReady();
    }

    const startTime = performance.now();
    const durationMs = 1050;
    const hardTimeoutMs = 2200;
    let rafId = 0;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const next = calculateLoaderProgress(
        elapsed,
        durationMs,
        assetReady,
        hardTimeoutMs
      );
      setProgress(next);

      if (next >= 100) {
        doneTimer = setTimeout(() => {
          if (!cancelled) {
            onComplete();
          }
        }, 180);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (doneTimer) clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  return (
    <motion.div
      data-testid="page-loader"
      role="progressbar"
      aria-label="Loading portfolio experience"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      initial={{ y: 0 }}
      exit={{
        y: '-100%',
        transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-50 bg-[#0C0C0C] text-[#D7E2EA] flex flex-col justify-between px-6 md:px-10 py-6 md:py-8 overflow-hidden select-none"
    >
      {/* Subtle 3D Studio Glow Matching Hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="w-[340px] sm:w-[480px] aspect-square rounded-full blur-[100px] opacity-65"
          style={{
            background:
              'radial-gradient(circle, rgba(220,38,38,0.2) 0%, rgba(168,85,247,0.12) 45%, transparent 72%)',
          }}
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[240px] sm:w-[320px] aspect-square rounded-full border border-[#BBCCD7]/[0.1]"
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-red-500/80 blur-[1px]" />
        </motion.div>
      </div>

      {/* Top Row */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex items-center justify-between text-xs sm:text-sm uppercase tracking-[0.22em] text-[#D7E2EA]/80 font-medium"
      >
        <span>{CREATOR_PROFILE.brandShort}</span>
        <span>{CREATOR_PROFILE.shortRole}</span>
      </motion.div>

      {/* Center Tabular Counter & Hairline Progress */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.28 } }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center justify-center gap-5"
      >
        <div className="flex items-baseline gap-1">
          <span className="hero-heading font-black text-7xl sm:text-8xl md:text-9xl leading-none tracking-tight tabular-nums">
            {String(progress).padStart(2, '0')}
          </span>
          <span className="text-[#BBCCD7]/70 font-light text-2xl sm:text-3xl">%</span>
        </div>

        <div className="w-48 sm:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-[width] duration-75 ease-out"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #646973 0%, #BBCCD7 55%, #ef4444 100%)',
            }}
          />
        </div>
      </motion.div>

      {/* Bottom Row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12, transition: { duration: 0.25 } }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex items-center justify-between text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#D7E2EA]/60 font-light"
      >
        <span>React · Next.js · Laravel · Three.js</span>
        <span>{CREATOR_PROFILE.location}</span>
      </motion.div>
    </motion.div>
  );
}
