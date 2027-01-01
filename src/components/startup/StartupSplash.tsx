import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import apexfitLogo from '../../assets/images/apexfit_logo_1798815686459.jpg';

interface StartupSplashProps {
  onComplete: () => void;
}

const SPLASH_DURATION_MS = 2350;
const REDUCED_DURATION_MS = 900;

export const StartupSplash: React.FC<StartupSplashProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const duration = prefersReducedMotion ? REDUCED_DURATION_MS : SPLASH_DURATION_MS;
    const timer = window.setTimeout(() => {
      onComplete();
    }, duration);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      role="dialog"
      aria-label="ApexFit startup screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.03 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.42, ease: [0.16, 1, 0.3, 1] }}
      onClick={onComplete}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030504] text-white select-none cursor-pointer overflow-hidden px-6"
    >
      {/* Subtle deep-green radial atmosphere against pure black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.16)_0%,rgba(22,101,52,0.06)_34%,rgba(3,5,4,0)_68%)]"
      />

      {/* Centered Logo & Brand Lockup */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center w-36 h-36 sm:w-48 sm:h-48"
        >
          {/* Thin geometric framing ring */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-emerald-500/20"
          />

          {!imageError ? (
            <img
              src={apexfitLogo}
              alt="ApexFit green and black logo"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-32 h-32 sm:w-44 sm:h-44 object-contain mix-blend-lighten"
            />
          ) : (
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#050806] border border-emerald-500/40 flex items-center justify-center">
              <svg
                viewBox="0 0 64 64"
                className="w-20 h-20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 50L32 10L56 50H44L32 29L20 50H8Z"
                  fill="#84cc16"
                />
                <path
                  d="M32 10L56 50H44L32 29V10Z"
                  fill="#22c55e"
                />
                <rect x="20" y="42" width="24" height="3.5" rx="1.5" fill="#030504" />
              </svg>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: prefersReducedMotion ? 0 : 0.22, duration: prefersReducedMotion ? 0.2 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-white">
            Apex<span className="text-lime-400">Fit</span>
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-emerald-100/70 tracking-wide">
            <span>Training</span>
            <span aria-hidden="true" className="mx-2 text-emerald-500/70">·</span>
            <span>Meal Plan</span>
            <span aria-hidden="true" className="mx-2 text-emerald-500/70">·</span>
            <span>Progress</span>
          </p>
        </motion.div>

        {/* Minimal green progress track */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: prefersReducedMotion ? 0 : 0.35, duration: 0.25 }}
          className="mt-9 w-48 sm:w-56"
        >
          <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                delay: prefersReducedMotion ? 0 : 0.25,
                duration: prefersReducedMotion ? 0.55 : 1.9,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-green-400 to-lime-400"
            />
          </div>
          <p className="mt-3 text-[12px] font-mono tabular-nums text-emerald-200/50 tracking-tight">
            6:00 AM – 11:00 PM
          </p>
        </motion.div>
      </div>

      {/* Accessible Skip control */}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onComplete();
        }}
        className="absolute bottom-8 z-20 min-h-[44px] px-5 text-xs font-medium text-emerald-200/70 hover:text-lime-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-lg whitespace-nowrap shrink-0"
      >
        Skip
      </button>
    </motion.div>
  );
};
