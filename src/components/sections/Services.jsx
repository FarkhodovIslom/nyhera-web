
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { services } from '../../data/mockData';

export function Services() {
  return (
    <section
      id="services"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <Reveal>
          <div>
            <span className="text-accent text-xs font-bold tracking-widest uppercase block mb-2">
              01 / Services
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-text uppercase tracking-tight">
              Capabilities
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-muted text-sm sm:text-base max-w-md leading-relaxed">
            End-to-end digital product design and software development tailored to
            scale your vision.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <Reveal key={service.id} delay={index * 0.08}>
            <motion.div
              whileHover={{ y: -2 }}
              className="bg-surface border border-white/10 rounded-2xl p-8 flex flex-col justify-between cursor-pointer group h-full hover:border-accent/35 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] text-accent font-extrabold tracking-wider">
                    {service.number}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-accent transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-text uppercase mb-3">
                  {service.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded bg-white/5 text-[11px] font-bold text-text uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
