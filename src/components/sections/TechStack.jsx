
const STACK = [
  'Figma',
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'Tailwind',
  'Vercel',
  'AWS',
  'Framer',
];

export function TechStack() {
  return (
    <section
      id="stack"
      className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
      aria-label="Tech stack"
    >
      <p className="text-center text-[11px] font-extrabold text-muted uppercase tracking-[0.3em] mb-6">
        Powered by
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 text-muted/60 font-mono text-xs sm:text-sm">
        {STACK.map((tool, i) => (
          <span key={tool} className="flex items-center gap-x-3 sm:gap-x-4">
            <span className="hover:text-text transition-colors">{tool}</span>
            {i < STACK.length - 1 && (
              <span className="text-muted/20" aria-hidden="true">
                ·
              </span>
            )}
          </span>
        ))}
      </div>
    </section>
  );
}
