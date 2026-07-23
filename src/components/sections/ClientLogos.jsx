
import { clients } from '../../data/mockData';

// Different typographic treatments to suggest distinct brand voices.
// Replace with real <img> logo files when available.
const styleMap = {
  serif: 'font-display font-extrabold text-2xl tracking-tight italic',
  wide: 'font-display font-black text-lg tracking-[0.4em]',
  mono: 'font-mono text-base tracking-widest font-bold',
  lower: 'font-display font-bold text-xl lowercase tracking-tight',
  upper: 'font-display font-extrabold text-lg tracking-[0.3em] uppercase',
  italic: 'font-display font-semibold text-2xl italic tracking-tight',
};

export function ClientLogos() {
  return (
    <section
      id="clients"
      className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
      aria-label="Trusted by"
    >
      <p className="text-center text-[11px] font-extrabold text-muted uppercase tracking-[0.3em] mb-8">
        Trusted by teams at
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
        {clients.map((c) => (
          <span
            key={c.name}
            className={`text-muted/70 hover:text-text transition-colors ${
              styleMap[c.style] || styleMap.mono
            }`}
          >
            {c.name}
          </span>
        ))}
      </div>
    </section>
  );
}
