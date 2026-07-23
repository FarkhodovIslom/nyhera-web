
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#team', label: 'Team' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-5 transition-all duration-300">
        <div className="max-w-6xl mx-auto">
          <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass rounded-full px-6 py-3 flex items-center justify-between shadow-2xl"
          >
            {/* Brand */}
            <a href="#hero" className="flex items-center gap-2 group min-touch-target">
              <picture>
                <source srcSet="/nythera_v1.webp" type="image/webp" />
                <img
                  src="/nythera_v1.png"
                  alt="Nythera"
                  width="28"
                  height="28"
                  loading="eager"
                  className="w-7 h-7 transition-transform group-hover:scale-105"
                />
              </picture>
              <span className="font-display font-extrabold text-xl tracking-tight text-text group-hover:text-accent transition-colors">
                NYTHERA<span className="text-accent">.</span>
              </span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-8 text-xs font-bold tracking-wider text-muted uppercase">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-text transition-colors py-2"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right side: CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="hidden sm:inline-flex min-touch-target items-center justify-center px-5 py-2 rounded-full bg-accent hover:bg-accent-dark text-white font-display font-bold text-xs tracking-wider uppercase transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Start Project
              </a>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden min-touch-target p-2 rounded-full text-muted hover:text-text focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </motion.nav>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="md:hidden mt-3 liquid-glass rounded-3xl p-6 space-y-1"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-xl hover:bg-white/5 text-sm font-bold text-text uppercase tracking-wider transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block mt-3 px-5 py-3 rounded-xl bg-accent text-white text-center text-xs font-bold uppercase tracking-wider"
                >
                  Start Project
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
