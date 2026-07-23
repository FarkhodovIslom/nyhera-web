
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left: Heading + Contact Info */}
        <div>
          <Reveal>
            <span className="text-accent text-xs font-bold tracking-widest uppercase block mb-2">
              07 / Contact
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-text uppercase tracking-tight mb-6">
              Let's Build <span className="text-accent italic">Together</span>.
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed mb-10 max-w-md">
              Ready to launch a new product or redesign an existing platform? Send us
              a brief and we'll reply within 24 hours.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-4 text-xs font-bold uppercase tracking-wider">
              <div className="flex items-center gap-3 text-text">
                <span className="text-accent">Email:</span>
                <a
                  href="mailto:hello@nythera.studio"
                  className="hover:text-accent transition-colors"
                >
                  hello@nythera.studio
                </a>
              </div>
              <div className="flex items-center gap-3 text-text">
                <span className="text-accent">Location:</span>
                <span>Tashkent, Uzbekistan (UTC+5)</span>
              </div>
              <div className="flex items-center gap-3 text-text">
                <span className="text-accent">Hours:</span>
                <span>Mon — Fri, 09:00 — 19:00</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: Contact Form */}
        <Reveal delay={0.2}>
          <form
            onSubmit={handleSubmit}
            className="liquid-glass rounded-2xl p-8 border border-white/10 space-y-5"
          >
            {/* Pricing Badge */}
            <div className="flex items-center gap-2 text-[11px] font-extrabold text-accent uppercase tracking-wider">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              Projects from $5,000 · Free 30-min discovery
            </div>
            <div>
              <label
                htmlFor="name"
                className="block text-[11px] font-extrabold text-muted uppercase tracking-wider mb-1.5"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full min-touch-target px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-text placeholder-muted/50 text-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[11px] font-extrabold text-muted uppercase tracking-wider mb-1.5"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="john@company.com"
                className="w-full min-touch-target px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-text placeholder-muted/50 text-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-[11px] font-extrabold text-muted uppercase tracking-wider mb-1.5"
              >
                Project Details
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your project requirements..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-text placeholder-muted/50 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>

            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full min-touch-target px-6 py-3.5 rounded-xl font-display font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 ${
                status === 'sent'
                  ? 'bg-emerald-500 text-white shadow-emerald-500/20'
                  : 'bg-accent hover:bg-accent-dark text-white shadow-accent/20'
              } ${status === 'sending' ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {status === 'sending' ? (
                'Sending...'
              ) : status === 'sent' ? (
                'Brief Sent ✓'
              ) : (
                <>
                  Send Brief
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </motion.button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
