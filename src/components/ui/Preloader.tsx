import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../../data/profile';

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(58), 160);
    const t2 = window.setTimeout(() => setProgress(92), 420);
    const t3 = window.setTimeout(() => setProgress(100), 660);
    const t4 = window.setTimeout(() => setVisible(false), 880);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04060b]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-20 w-20 items-center justify-center"
          >
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1.5"
                fill="none"
              />
              <motion.circle
                cx="40"
                cy="40"
                r="36"
                stroke="url(#preloaderGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={226}
                animate={{ strokeDashoffset: 226 - (226 * progress) / 100 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#818cf8" />
                </linearGradient>
              </defs>
            </svg>
            <span className="font-display text-lg font-semibold tracking-wider text-white">
              {PROFILE.monogram}
            </span>
          </motion.div>

          <div className="mt-6 flex items-center gap-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-slate-400">
              Initializing 3D Scene
            </span>
            <span className="font-mono-tech text-[11px] text-sky-400">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
