
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';

/**
 * Floating liquid-glass CTA pill, mobile only.
 * Appears after the user scrolls past the hero (300px threshold).
 * Dismissable; stays dismissed for the session via sessionStorage.
 */
export function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('sticky-cta-dismissed') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (dismissed) return;
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  const dismiss = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDismissed(true);
    try {
      sessionStorage.setItem('sticky-cta-dismissed', '1');
    } catch {}
  };

  return (
    <AnimatePresence>
      {!dismissed && visible && (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="md:hidden fixed bottom-5 right-5 z-40 flex items-center gap-2"
        >
          <a
            href="#contact"
            className="liquid-glass rounded-full pl-4 pr-2 py-2 flex items-center gap-2 shadow-2xl border border-white/10 hover:border-accent/40 transition-colors"
            aria-label="Get in touch"
          >
            <span className="font-display font-extrabold text-[11px] uppercase tracking-wider text-text">
              Get in Touch
            </span>
            <span className="w-7 h-7 rounded-full bg-accent flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5 text-white" />
            </span>
          </a>
          <button
            onClick={dismiss}
            aria-label="Dismiss"
            className="liquid-glass w-9 h-9 rounded-full flex items-center justify-center text-muted hover:text-text text-sm border border-white/10"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
