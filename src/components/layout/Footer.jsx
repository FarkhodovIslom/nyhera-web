
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const footerLinks = {
  navigation: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ],
  social: [
    { label: 'Twitter', href: '#', icon: Twitter },
    { label: 'LinkedIn', href: '#', icon: Linkedin },
    { label: 'Instagram', href: '#', icon: Instagram },
    { label: 'GitHub', href: '#', icon: Github },
  ],
  services: [
    { label: 'Brand Identity', href: '#services' },
    { label: 'Web Development', href: '#services' },
    { label: 'UI/UX Design', href: '#services' },
    { label: 'Mobile Apps', href: '#services' },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-bg border-t border-border">
      {/* Dot Grid Background */}
      <div className="absolute inset-0 dot-grid opacity-20" />
      
      {/* Top Section */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-20 lg:pt-32">
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 lg:mb-32"
        >
          <h2 className="font-display text-display-lg lg:text-display-xl mb-6 text-balance">
            Have a project in mind?
            <br />
            <span className="text-accent">Let's create together.</span>
          </h2>
          <a 
            href="mailto:hello@nythera.studio" 
            className="inline-flex items-center gap-3 font-mono text-xl lg:text-2xl text-text hover:text-accent transition-colors group"
          >
            hello@nythera.studio
            <span className="w-8 h-px bg-accent origin-left group-hover:scale-x-150 transition-transform" />
          </a>
        </motion.div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pb-16 border-b border-border">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-display font-bold text-2xl">NYTHERA</span>
              <span className="w-2 h-2 bg-accent rounded-full" />
            </div>
            <p className="font-body text-sm text-muted max-w-xs">
              A collective of designers and developers crafting exceptional digital experiences.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted mb-6">Navigation</h4>
            <ul className="space-y-4">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="font-body text-sm text-text hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted mb-6">Services</h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="font-body text-sm text-text hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted mb-6">Connect</h4>
            <ul className="space-y-4">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="font-body text-sm text-text hover:text-accent transition-colors flex items-center gap-2 group"
                  >
                    <link.icon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between py-8">
          <div className="flex items-center gap-6 mb-4 md:mb-0">
            <p className="font-mono text-xs text-muted">
              © 2024 Nythera Studio. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a 
              href="#" 
              className="font-mono text-xs text-muted hover:text-accent transition-colors"
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="font-mono text-xs text-muted hover:text-accent transition-colors"
            >
              Terms of Service
            </a>
            <a 
              href="#" 
              className="font-mono text-xs text-accent hover:text-text transition-colors"
            >
              ↑ Back to top
            </a>
          </div>
        </div>
      </div>

      {/* Large Background Text */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.03 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none"
      >
        <span className="font-display font-bold text-[15vw] leading-none text-text block text-right pr-4">
          NYTHERA
        </span>
      </motion.div>
    </footer>
  );
}
