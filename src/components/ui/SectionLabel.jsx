
import { motion } from 'framer-motion';

export function SectionLabel({ number, title, className = '' }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`flex items-center gap-4 mb-8 ${className}`}
    >
      <span className="font-mono text-xs text-muted tracking-widest">{number}</span>
      <span className="w-12 h-px bg-border" />
      <span className="font-mono text-xs text-muted uppercase tracking-widest">{title}</span>
    </motion.div>
  );
}
