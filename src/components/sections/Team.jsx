
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Github, Dribbble } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { Reveal } from '../ui/Reveal';
import { team } from '../../data/mockData';

const socialIcons = {
  twitter: Twitter,
  linkedin: Linkedin,
  github: Github,
  dribbble: Dribbble,
};

export function Team() {
  return (
    <section id="team" className="section relative bg-elevated">
      {/* Background Elements */}
      <div className="absolute inset-0 dot-grid opacity-20" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <SectionLabel number="04" title="The Collective" />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <Reveal>
            <h2 className="font-display text-display-lg max-w-xl text-balance">
              The minds <span className="text-accent">behind</span> the work
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-body text-muted max-w-md text-balance">
              A diverse team of passionate designers and developers united by a shared vision 
              of creating exceptional digital experiences.
            </p>
          </Reveal>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.1}>
              <TeamCard member={member} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamCard({ member, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover="hover"
      className="group relative"
    >
      {/* Card */}
      <div className="relative overflow-hidden bg-bg border border-border p-6 transition-all duration-500 group-hover:border-accent/50">
        {/* Avatar */}
        <div className="relative mb-6">
          <div className="aspect-square overflow-hidden">
            <motion.img
              src={member.avatar}
              alt={member.name}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              variants={{
                hover: { scale: 1.1 },
              }}
            />
          </div>
          
          {/* Accent Ring on Hover */}
          <motion.div
            className="absolute inset-0 border-2 border-accent rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            variants={{
              hover: { opacity: 1, scale: 1.1 },
            }}
            transition={{ duration: 0.4 }}
          />

          {/* Social Icons - Slide up on hover */}
          <motion.div
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2"
            variants={{
              hover: { y: 0, opacity: 1 },
            }}
            initial={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {Object.entries(member.social).map(([platform, url]) => {
              const Icon = socialIcons[platform];
              return (
                <motion.a
                  key={platform}
                  href={url}
                  whileHover={{ y: -4, backgroundColor: 'var(--accent)' }}
                  className="w-8 h-8 bg-surface border border-border rounded-full flex items-center justify-center"
                >
                  <Icon className="w-3.5 h-3.5 text-text" />
                </motion.a>
              );
            })}
          </motion.div>
        </div>

        {/* Info */}
        <div className="text-center">
          <h3 className="font-display text-xl mb-1 group-hover:text-accent transition-colors">
            {member.name}
          </h3>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            {member.role}
          </p>
        </div>

        {/* Number Badge */}
        <span className="absolute top-4 right-4 font-mono text-xs text-border group-hover:text-accent/30 transition-colors">
          0{index + 1}
        </span>
      </div>

      {/* Hover Glow */}
      <motion.div
        className="absolute -inset-px bg-gradient-to-r from-accent/0 via-accent/20 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ borderRadius: '1px' }}
      />
    </motion.div>
  );
}
