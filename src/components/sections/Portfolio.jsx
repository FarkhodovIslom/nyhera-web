
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { Reveal } from '../ui/Reveal';
import { projects } from '../../data/mockData';

export function Portfolio() {
  return (
    <section id="work" className="section relative bg-elevated">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel number="02" title="Selected Work" />
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <Reveal>
            <h2 className="font-display text-display-lg max-w-xl text-balance">
              Projects that <span className="text-accent">speak</span> for us
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-body text-muted max-w-md text-balance">
              A curated selection of our finest work. Each project represents our commitment 
              to excellence and attention to detail.
            </p>
          </Reveal>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative aspect-[4/3] overflow-hidden bg-bg cursor-pointer"
    >
      {/* Image */}
      <motion.img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: isHovered ? 1.1 : 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* Overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent"
        animate={{ opacity: isHovered ? 1 : 0.7 }}
        transition={{ duration: 0.4 }}
      />

      {/* Accent Glow */}
      <motion.div
        className="absolute w-64 h-64 rounded-full blur-3xl"
        style={{ background: project.color }}
        animate={{
          opacity: isHovered ? 0.3 : 0,
          x: isHovered ? 50 : 0,
          y: isHovered ? -30 : 0,
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Content */}
      <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-muted mb-2 block">
              {project.category} — {project.year}
            </span>
            <h3 className="font-display text-2xl lg:text-3xl text-text group-hover:text-accent transition-colors">
              {project.title}
            </h3>
          </div>
          <motion.div
            animate={{ 
              x: isHovered ? 0 : 20,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="w-12 h-12 border border-accent rounded-full flex items-center justify-center"
          >
            <ArrowUpRight className="w-5 h-5 text-accent" />
          </motion.div>
        </div>
      </div>

      {/* Border */}
      <motion.div
        className="absolute inset-0 border border-transparent"
        animate={{ 
          borderColor: isHovered ? project.color : 'transparent',
        }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}
