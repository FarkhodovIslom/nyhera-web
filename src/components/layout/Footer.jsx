
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const socials = [
  { label: 'Twitter', href: '#', icon: Twitter },
  { label: 'LinkedIn', href: '#', icon: Linkedin },
  { label: 'Instagram', href: '#', icon: Instagram },
  { label: 'GitHub', href: '#', icon: Github },
];

export function Footer() {
  return (
    <footer className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <picture>
          <source srcSet="/nythera_v1.webp" type="image/webp" />
          <img
            src="/nythera_v1.png"
            alt="Nythera"
            width="24"
            height="24"
            loading="lazy"
            className="w-6 h-6"
          />
        </picture>
        <span className="font-display font-extrabold text-lg text-text">
          NYTHERA<span className="text-accent">.</span>
        </span>
        <span className="text-xs text-muted font-bold uppercase tracking-wider">
          © 2026 NYTHERA Studio. All rights reserved.
        </span>
      </div>

      <div className="flex items-center gap-5">
        {socials.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="text-muted hover:text-text transition-colors"
          >
            <Icon className="w-4 h-4" />
          </a>
        ))}
        <a
          href="#hero"
          className="text-xs font-bold text-muted hover:text-text transition-colors uppercase tracking-wider ml-2"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
