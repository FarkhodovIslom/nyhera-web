
import { Reveal } from '../ui/Reveal';
import { team } from '../../data/mockData';

export function Team() {
  return (
    <section
      id="team"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <Reveal>
          <div>
            <span className="text-accent text-xs font-bold tracking-widest uppercase block mb-2">
              04 / The Team
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-text uppercase tracking-tight">
              Engineering &amp; Design
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-muted text-sm sm:text-base max-w-md leading-relaxed">
            Direct access to seasoned engineers and designers — no middle management
            layers.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member, index) => (
          <Reveal key={member.id} delay={index * 0.08}>
            <div className="bg-surface border border-white/10 rounded-2xl p-4 overflow-hidden group h-full hover:border-accent/35 transition-all duration-300">
              <div className="relative overflow-hidden rounded-xl aspect-[4/5] mb-4 bg-elevated">
                <img
                  src={member.avatar}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <div className="px-1">
                <h3 className="font-display font-extrabold text-base text-text uppercase mb-0.5">
                  {member.name}
                </h3>
                <p className="text-[11px] text-accent font-extrabold uppercase tracking-wider">
                  {member.role}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
