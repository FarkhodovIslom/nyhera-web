import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function NotFound() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div
        className="accent-glow"
        style={{ top: '20%', right: '-10%' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <picture>
            <source srcSet="/nythera_v1.webp" type="image/webp" />
            <img
              src="/nythera_v1.png"
              alt="Nythera"
              width="36"
              height="36"
              className="w-9 h-9"
            />
          </picture>
          <span className="font-display font-extrabold text-xl tracking-tight text-text">
            NYTHERA<span className="text-accent">.</span>
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black text-[clamp(6rem,18vw,14rem)] leading-none tracking-tight text-text text-balance"
        >
          <span className="text-accent">4</span>0<span className="text-accent">4</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="font-display font-extrabold text-2xl sm:text-3xl text-text uppercase tracking-tight mt-6"
        >
          Off the grid.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-muted text-base sm:text-lg leading-relaxed mt-4 max-w-xl mx-auto"
        >
          We build digital products that stand apart. This URL didn't. Head back
          to the homepage or get in touch if we should fix something.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <Link
            to="/"
            className="min-touch-target px-8 py-3.5 rounded-xl bg-accent hover:bg-accent-dark text-white font-display font-bold text-xs tracking-wider uppercase transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
          >
            <span>Back to Nythera</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <a
            href="mailto:hello@nythera.studio"
            className="min-touch-target px-8 py-3.5 rounded-xl border border-white/15 hover:border-accent text-text font-display font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center"
          >
            Report this URL
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="font-mono text-[11px] text-muted uppercase tracking-[0.3em] mt-16"
        >
          Error · Page not found
        </motion.p>
      </div>
    </main>
  );
}
