import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(54), 150);
    const t2 = window.setTimeout(() => setProgress(91), 390);
    const t3 = window.setTimeout(() => setProgress(100), 620);
    const t4 = window.setTimeout(() => setVisible(false), 820);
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
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
          aria-hidden="true"
        >
          <span className="font-display text-4xl font-bold tracking-[0.22em] text-white sm:text-5xl">
            KARTHIK<span className="text-[#ff3b1d]">.</span>
          </span>
          <div className="mt-6 h-[1px] w-48 overflow-hidden bg-white/15">
            <motion.div
              className="h-full bg-[#ff3b1d]"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            />
          </div>
          <span className="mt-3 font-mono-tech text-[10px] tracking-[0.3em] text-zinc-500">
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
