import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Preloader: shows on every fresh page load, fades out after ~1500ms.
 * Sits above the grain overlay (z-10000) so the brand mark is presented
 * against a clean canvas.
 */
export function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.85, ease: [0.25, 1, 0.5, 1] } }}
          className="fixed inset-0 z-[10000] bg-bg flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3"
          >
            <picture>
              <source srcSet="/nythera_v1.webp" type="image/webp" />
              <img
                src="/nythera_v1.png"
                alt=""
                width="40"
                height="40"
                className="w-10 h-10"
              />
            </picture>
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-text tracking-tight">
              NYTHERA<span className="text-accent">.</span>
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
