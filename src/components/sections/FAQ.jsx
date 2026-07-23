
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { faq } from '../../data/mockData';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <Reveal>
          <div>
            <span className="text-accent text-xs font-bold tracking-widest uppercase block mb-2">
              06 / FAQ
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-text uppercase tracking-tight">
              Questions
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-muted text-sm sm:text-base max-w-md leading-relaxed">
            Six things clients ask before we start. Don't see yours? Email us
            directly.
          </p>
        </Reveal>
      </div>

      <div className="divide-y divide-white/5 border-y border-white/5">
        {faq.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <Reveal key={i} delay={i * 0.05}>
              <div>
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[44px] py-5 flex items-center justify-between gap-6 text-left group"
                >
                  <span
                    className={`font-display font-extrabold text-base sm:text-lg uppercase tracking-tight transition-colors ${
                      isOpen ? 'text-accent' : 'text-text group-hover:text-accent'
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                      isOpen
                        ? 'border-accent bg-accent text-white rotate-180'
                        : 'border-white/15 text-muted group-hover:border-accent group-hover:text-accent'
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-muted text-sm sm:text-base leading-relaxed max-w-3xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
