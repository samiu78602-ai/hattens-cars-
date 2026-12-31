import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LOADER_KEY = 'hatten_auto_loader_seen';

export function PageLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    try {
      if (sessionStorage.getItem(LOADER_KEY)) return;
      sessionStorage.setItem(LOADER_KEY, '1');
    } catch {
      return;
    }
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 760);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="hatten-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#0B0B0C]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold tracking-tight text-[#F3EBDD]">
                Hatten Auto
              </span>
              <span className="text-2xl font-bold text-[#F3EBDD]/75">حطين</span>
            </div>
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#F3EBDD]/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-[#C8102E]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
