
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 dot-grid opacity-40" />
      
      {/* Accent Glow */}
      <div 
        className="accent-glow"
        style={{
          top: '20%',
          right: '-10%',
        }}
      />
      <div 
        className="accent-glow opacity-30"
        style={{
          bottom: '10%',
          left: '-20%',
        }}
      />

      {/* Large Background Number */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.03 }}
        transition={{ duration: 1.5, delay: 1 }}
        className="absolute font-display font-bold text-[30vw] leading-none select-none pointer-events-none"
      >
        N
      </motion.span>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              Premium Digital Studio
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="font-display text-display-xl mb-8 text-balance"
          >
            We build digital products that{' '}
            <span className="relative inline-block">
              <span className="text-accent">don't</span>
              <svg
                className="absolute -bottom-2 left-0 w-full h-3"
                viewBox="0 0 200 12"
                fill="none"
              >
                <motion.path
                  d="M2 8 Q50 2 100 8 T198 8"
                  stroke="#d41c4b"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 1.5, ease: 'easeOut' }}
                />
              </svg>
            </span>{' '}
            blend in.
          </motion.h1>

          {/* Subtext */}
          <motion.p 
            variants={itemVariants}
            className="font-body text-lg lg:text-xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            A collective of designers and developers crafting exceptional digital experiences. 
            We transform complex ideas into elegant, high-performance products.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="primary" size="lg" href="#work">
              View Our Work
            </Button>
            <Button variant="secondary" size="lg" href="#contact">
              Get in Touch
            </Button>
          </motion.div>

          {/* Meta Info */}
          <motion.div 
            variants={itemVariants}
            className="mt-20 flex items-center justify-center gap-12"
          >
            <div className="text-center">
              <span className="font-mono text-3xl font-bold text-accent">50+</span>
              <p className="font-mono text-xs uppercase tracking-widest text-muted mt-1">Projects</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <span className="font-mono text-3xl font-bold text-accent">98%</span>
              <p className="font-mono text-xs uppercase tracking-widest text-muted mt-1">Satisfaction</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <span className="font-mono text-3xl font-bold text-accent">24/7</span>
              <p className="font-mono text-xs uppercase tracking-widest text-muted mt-1">Support</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-muted">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-5 h-5 text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
