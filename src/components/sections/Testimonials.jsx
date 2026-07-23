
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { Reveal } from '../ui/Reveal';
import { testimonials } from '../../data/mockData';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="section relative bg-bg overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute w-[800px] h-[800px] rounded-full blur-[200px] opacity-10"
          style={{
            background: 'var(--accent)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <SectionLabel number="05" title="Client Words" />

        {/* Section Header */}
        <div className="mb-16">
          <Reveal>
            <h2 className="font-display text-display-lg max-w-xl text-balance">
              Don't just take <span className="text-accent">our</span> word
            </h2>
          </Reveal>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Quote Icon */}
            <div className="absolute -top-8 -left-4 md:-left-12">
              <Quote className="w-16 h-16 text-accent/20" />
            </div>

            {/* Quote */}
            <blockquote className="relative">
              <p className="font-display text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-12 text-balance">
                "{current.quote}"
              </p>

              {/* Author */}
              <footer className="flex items-center gap-6">
                <div className="w-16 h-px bg-accent" />
                <div>
                  <cite className="font-display text-lg not-italic">
                    {current.author}
                  </cite>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted mt-1">
                    {current.role} at {current.company}
                  </p>
                </div>
              </footer>
            </blockquote>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-16 pt-8 border-t border-border">
            {/* Dots */}
            <div className="flex items-center gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'w-8 bg-accent' 
                      : 'bg-border hover:bg-muted'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-4">
              <motion.button
                onClick={prev}
                whileHover={{ x: -4 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 border border-border rounded-full flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={next}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 border border-border rounded-full flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
