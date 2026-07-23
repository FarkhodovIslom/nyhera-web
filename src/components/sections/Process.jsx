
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
              03 / Methodology
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-text uppercase tracking-tight">
              How We Deliver
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-muted text-sm sm:text-base max-w-md leading-relaxed">
            A disciplined development workflow designed for predictability, quality,
            and speed.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {process.map((step, index) => (
          <Reveal key={step.id} delay={index * 0.08}>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 h-full">
              <span className="text-[11px] text-accent font-extrabold block mb-4 uppercase tracking-wider">
                Step {step.number}
              </span>
              <h3 className="font-display font-extrabold text-lg text-text uppercase mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
