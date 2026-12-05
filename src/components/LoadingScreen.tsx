import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  reducedMotion: boolean;
}

export function LoadingScreen({ reducedMotion }: LoadingScreenProps) {
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-500/30 bg-slate-900/80 shadow-[0_0_50px_-10px_rgba(59,130,246,0.6)]"
            >
              <ShieldCheck className="h-9 w-9 text-blue-400" />
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-2xl border-t-2 border-r-2 border-violet-500/70"
              />
            </motion.div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="font-display text-sm font-semibold tracking-[0.25em] text-slate-200 uppercase">
                Mohit Kumar
              </span>
              <span className="font-mono text-xs text-teal-400">
                INITIALIZING RISK TELEMETRY...
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
