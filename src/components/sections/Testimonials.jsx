
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { Slider } from '../ui/Slider';
import { testimonials } from '../../data/mockData';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  const padded = (n) => String(n).padStart(2, '0');
  const position = `${padded(index + 1)} / ${padded(testimonials.length)}`;

  return (
    <section
      id="testimonials"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
    >
      <Reveal>
        <span className="text-muted text-xs font-bold tracking-widest uppercase block mb-8">
          05 / Reviews
        </span>
      </Reveal>

      <Reveal>
        <div className="liquid-glass rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote className="font-display font-extrabold text-2xl sm:text-4xl text-text tracking-tight leading-snug mb-10 text-balance">
                "{current.quote}"
              </blockquote>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-white/10">
                <div>
                  <h4 className="font-display font-extrabold text-sm text-text uppercase">
                    {current.author}
                  </h4>
                  <p className="text-xs text-muted font-bold uppercase tracking-wider mt-1">
                    {current.role}, {current.company}
                  </p>
                </div>

                {/* iOS 26 slider */}
                <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-72">
                  <button
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="min-touch-target p-2 rounded-lg bg-white/5 border border-white/10 text-text hover:bg-accent hover:border-accent transition-all shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="flex-1 min-w-0">
                    <Slider
                      value={index}
                      min={0}
                      max={testimonials.length - 1}
                      step={1}
                      onChange={setIndex}
                      showTicks
                      tickCount={testimonials.length}
                      ariaLabel="Testimonial position"
                    />
                  </div>

                  <button
                    onClick={next}
                    aria-label="Next testimonial"
                    className="min-touch-target p-2 rounded-lg bg-white/5 border border-white/10 text-text hover:bg-accent hover:border-accent transition-all shrink-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Mobile swipe hint */}
              <div className="mt-3 sm:hidden text-center">
                <span className="text-[10px] font-extrabold text-muted/60 uppercase tracking-[0.3em]">
                  ← Drag to explore →
                </span>
              </div>

              {/* Position indicator */}
              <div className="mt-4 text-right">
                <span className="text-[11px] font-extrabold text-muted uppercase tracking-widest">
                  {position}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
