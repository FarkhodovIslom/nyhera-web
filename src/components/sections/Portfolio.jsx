import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { projects } from '../../data/mockData';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'brand', label: 'Branding' },
  { key: 'web', label: 'Web Apps' },
  { key: 'mobile', label: 'Mobile' },
];

function projectMatchesFilter(project, filter) {
  if (filter === 'all') return true;
  const cat = project.category.toLowerCase();
  if (filter === 'brand') return cat.includes('brand');
  if (filter === 'web') return cat.includes('web') || cat.includes('ui');
  if (filter === 'mobile') return cat.includes('mobile');
  return true;
}

export function Portfolio() {
  const [active, setActive] = useState('all');
  const [selected, setSelected] = useState(null);
  const visible = projects.filter((p) => projectMatchesFilter(p, active));

  const close = useCallback(() => setSelected(null), []);

  // Lock body scroll + Escape handler when modal is open
  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected, close]);

  return (
    <section
      id="work"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <Reveal>
          <div>
            <span className="text-muted text-xs font-bold tracking-widest uppercase block mb-2">
              02 / Selected Work
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-text uppercase tracking-tight">
              Recent Projects
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-muted text-sm sm:text-base max-w-md leading-relaxed">
            A selection of digital products built for innovative teams and ambitious
            founders.
          </p>
        </Reveal>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 w-fit mb-10 overflow-x-auto no-scrollbar">
        {FILTERS.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setActive(filter.key)}
            className={`min-h-[44px] min-w-[44px] px-4 flex items-center justify-center rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
              active === filter.key
                ? 'bg-accent text-white'
                : 'text-muted hover:text-text'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {visible.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08}>
            <ProjectCard
              project={project}
              featured={Boolean(project.featured) && active === 'all'}
              onOpen={() => setSelected(project)}
            />
          </Reveal>
        ))}
      </div>

      <ProjectModal project={selected} onClose={close} />
    </section>
  );
}

function ProjectCard({ project, featured = false, onOpen }) {
  // Build srcset from Unsplash URL (supports ?w= param)
  const baseSrc = project.image;
  const srcset = [400, 800, 1200, 1800]
    .map((w) => `${baseSrc.replace(/([?&])w=\d+/, (_m, s) => `${s}w=${w}`)} ${w}w`)
    .join(', ');

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group text-left w-full ${featured ? 'lg:col-span-3' : ''}`}
      aria-label={`Open ${project.title} case study`}
    >
      <div
        className={`relative overflow-hidden rounded-2xl bg-elevated border border-white/10 mb-4 ${
          featured ? 'aspect-[21/9]' : 'aspect-[16/10]'
        }`}
      >
        <img
          src={baseSrc}
          srcSet={srcset}
          sizes={
            featured
              ? '(min-width: 1024px) 90vw, 100vw'
              : '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw'
          }
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
        {featured && (
          <span className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-white text-[10px] font-extrabold uppercase tracking-widest">
            Featured Project
          </span>
        )}
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="text-[10px] text-muted font-extrabold uppercase tracking-wider block mb-1">
            {project.category} — {project.year}
          </span>
          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-text group-hover:text-accent transition-colors uppercase">
            {project.title}
          </h3>
          {featured && project.tagline && (
            <p className="font-body text-muted text-sm leading-relaxed mt-2 max-w-2xl">
              {project.tagline}
            </p>
          )}
        </div>
        {featured && project.metrics ? (
          <div className="hidden sm:flex items-stretch gap-6 shrink-0 border-l border-white/10 pl-6">
            {project.metrics.map((m) => (
              <div key={m.label} className="text-right">
                <span className="font-display font-extrabold text-xl text-accent block">
                  {m.value}
                </span>
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-accent transition-colors shrink-0 mt-2" />
        )}
      </div>
    </button>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

          {/* Modal container */}
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative liquid-glass rounded-2xl border border-white/10 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 min-touch-target w-10 h-10 rounded-full bg-bg/70 backdrop-blur-md border border-white/10 flex items-center justify-center text-muted hover:text-text transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Image */}
            <div className="aspect-[16/9] overflow-hidden rounded-t-2xl bg-elevated">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-[10px] text-accent font-extrabold uppercase tracking-wider block mb-1">
                  {project.category} — {project.year}
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-text uppercase tracking-tight">
                  {project.title}
                </h3>
              </div>

              {project.tagline && (
                <p className="text-muted text-base leading-relaxed">
                  {project.tagline}
                </p>
              )}

              {project.metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <span className="font-display font-extrabold text-xl sm:text-2xl text-accent block">
                        {m.value}
                      </span>
                      <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="font-mono text-[10px] text-muted uppercase tracking-widest">
                  Case study · Nythera Studio
                </span>
                <a
                  href="mailto:hello@nythera.studio?subject=Project inquiry"
                  className="font-display font-extrabold text-[11px] uppercase tracking-wider text-accent hover:text-text transition-colors flex items-center gap-1"
                >
                  Discuss a similar project
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}