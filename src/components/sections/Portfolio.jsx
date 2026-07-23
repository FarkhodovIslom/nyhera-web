
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
  const visible = projects.filter((p) => projectMatchesFilter(p, active));

  return (
    <section
      id="work"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <Reveal>
          <div>
            <span className="text-accent text-xs font-bold tracking-widest uppercase block mb-2">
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {visible.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  // Build srcset from Unsplash URL (supports ?w= param)
  const baseSrc = project.image;
  const srcset = [400, 800, 1200]
    .map((w) => `${baseSrc.replace(/([?&])w=\d+/, (_m, s) => `${s}w=${w}`)} ${w}w`)
    .join(', ');

  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl bg-elevated border border-white/10 aspect-[16/10] mb-4">
        <img
          src={baseSrc}
          srcSet={srcset}
          sizes="(min-width: 1024px) 45vw, (min-width: 640px) 90vw, 100vw"
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
      </div>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] text-accent font-extrabold uppercase tracking-wider block mb-1">
            {project.category} — {project.year}
          </span>
          <h3 className="font-display font-extrabold text-xl text-text group-hover:text-accent transition-colors uppercase">
            {project.title}
          </h3>
        </div>
        <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-text transition-colors" />
      </div>
    </div>
  );
}
