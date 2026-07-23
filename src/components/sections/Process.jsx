
import { Reveal } from '../ui/Reveal';
import { process } from '../../data/mockData';

export function Process() {
  return (
    <section
      id="process"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <Reveal>
          <div>
            <span className="text-accent text-xs font-bold tracking-widest uppercase block mb-2">
              03 / Why Us
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-text uppercase tracking-tight">
              Principles
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-muted text-sm sm:text-base max-w-md leading-relaxed">
            Four commitments that define how we work and why teams hire us twice.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {process.map((step, index) => (
          <Reveal key={step.id} delay={index * 0.08}>
            <div className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-accent/35 hover:bg-white/[0.04] transition-all duration-300 h-full flex flex-col gap-4">
              <span className="font-mono text-[11px] font-extrabold text-accent uppercase tracking-[0.3em]">
                {step.number}
              </span>
              <h3 className="font-display font-extrabold text-2xl text-text group-hover:text-accent transition-colors tracking-tight">
                {step.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
