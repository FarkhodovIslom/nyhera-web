
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { Reveal } from '../ui/Reveal';
import { services } from '../../data/mockData';

export function Services() {
  return (
    <section id="services" className="section relative bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel number="01" title="Services" />
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <Reveal>
            <h2 className="font-display text-display-lg max-w-xl text-balance">
              What we <span className="text-accent">do best</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-body text-muted max-w-md text-balance">
              From brand strategy to digital products, we offer comprehensive solutions 
              that drive growth and create lasting impact.
            </p>
          </Reveal>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ x: 8 }}
                className="group relative p-8 lg:p-10 bg-elevated border border-border hover:border-accent transition-all duration-500"
              >
                {/* Accent Line */}
                <motion.div 
                  className="absolute left-0 top-0 bottom-0 w-0 bg-accent/10"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.5 }}
                />

                <div className="relative z-10">
                  {/* Number */}
                  <span className="font-mono text-6xl font-bold text-border group-hover:text-accent/20 transition-colors">
                    {service.number}
                  </span>

                  {/* Content */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-display text-2xl lg:text-3xl text-text group-hover:text-accent transition-colors">
                        {service.title}
                      </h3>
                      <ArrowUpRight className="w-6 h-6 text-muted group-hover:text-accent transition-colors -translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
                    </div>
                    
                    <p className="font-body text-muted leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="font-mono text-xs uppercase tracking-wider px-3 py-1 border border-border text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
