
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SectionLabel } from '../ui/SectionLabel';
import { Reveal } from '../ui/Reveal';
import { process } from '../../data/mockData';
import { Lightbulb, PenTool, Code, Rocket } from 'lucide-react';

const icons = [Lightbulb, PenTool, Code, Rocket];

export function Process() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="process" className="section relative bg-bg overflow-hidden">
      {/* Background Accent */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full opacity-10"
        style={{
          background: 'linear-gradient(180deg, rgba(212,28,75,0.1) 0%, transparent 100%)',
        }}
      />

      <div ref={containerRef} className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <SectionLabel number="03" title="How We Work" />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <Reveal>
            <h2 className="font-display text-display-lg max-w-xl text-balance">
              From idea to <span className="text-accent">reality</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-body text-muted max-w-md text-balance">
              A proven methodology that ensures every project delivers exceptional results 
              on time and within budget.
            </p>
          </Reveal>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2 hidden md:block" />
          <div 
            className="absolute left-0 md:left-1/2 top-0 w-px bg-accent md:-translate-x-1/2 hidden md:block"
            style={{ height: progressHeight }}
          />

          {/* Mobile Progress Line */}
          <div className="absolute left-0 md:hidden top-0 bottom-0 w-px bg-border" />
          <div 
            className="absolute left-0 md:hidden top-0 w-px bg-accent"
            style={{ height: progressHeight }}
          />

          {/* Steps */}
          <div className="space-y-16 md:space-y-24">
            {process.map((step, index) => {
              const Icon = icons[index];
              const isEven = index % 2 === 0;

              return (
                <Reveal key={step.id} delay={index * 0.15}>
                  <motion.div
                    className={`relative flex flex-col md:flex-row items-start gap-8 md:gap-16 ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                    initial={{ opacity: 0, x: isEven ? -60 : 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                    viewport={{ once: true, margin: '-100px' }}
                  >
                    {/* Content */}
                    <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'} md:pr-16`}>
                      <div className={`inline-flex items-center gap-3 mb-4 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                        <div className="w-10 h-10 border border-accent/30 rounded-full flex items-center justify-center bg-bg">
                          <Icon className="w-4 h-4 text-accent" />
                        </div>
                        <span className="font-mono text-5xl font-bold text-border group-hover:text-accent/20 transition-colors">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="font-display text-3xl mb-4">{step.title}</h3>
                      <p className="font-body text-muted leading-relaxed max-w-md mx-auto md:mx-0">
                        {step.description}
                      </p>
                    </div>

                    {/* Center Dot */}
                    <div className="absolute left-0 md:left-1/2 top-0 md:-translate-x-1/2 w-4 h-4 bg-accent rounded-full shadow-[0_0_20px_rgba(212,28,75,0.5)]" />

                    {/* Spacer for other side */}
                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
