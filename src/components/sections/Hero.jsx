
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { stats } from '../../data/mockData';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-36 pb-20 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col items-center text-center"
    >
      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase leading-[1.02] text-text max-w-5xl mb-8"
      >
        We build digital products that{' '}
        <span className="text-accent italic font-black">stand apart</span>.
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="text-muted text-base sm:text-lg md:text-xl max-w-2xl font-normal leading-relaxed mb-12"
      >
        An elite collective of product designers and full-stack engineers crafting
        high-performance digital platforms, brand identities, and custom web software.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-20"
      >
        <a
          href="#work"
          className="group w-full sm:w-auto min-touch-target px-8 py-3.5 rounded-xl border border-accent text-accent hover:bg-accent hover:text-white font-display font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2"
        >
          <span>View Portfolio</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href="#contact"
          className="w-full sm:w-auto min-touch-target px-8 py-3.5 rounded-xl border border-white/15 hover:border-accent text-text font-display font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center"
        >
          Get In Touch
        </a>
      </motion.div>

      {/* Key Metrics Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.75 }}
        className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/10"
      >
        {stats.map((stat, index) => (
          <div key={stat.label} className="text-center">
            <span
              className={`font-display font-extrabold text-3xl sm:text-4xl block mb-1 ${
                index === 1 ? 'text-accent' : 'text-text'
              }`}
            >
              {stat.number}
            </span>
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#clients"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-16 flex flex-col items-center gap-2 text-muted hover:text-text transition-colors"
        aria-label="Scroll to clients"
      >
        <span className="text-[10px] font-bold tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
