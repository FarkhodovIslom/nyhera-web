
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send, Mail, MapPin, Clock } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    
    // Reset success state after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@nythera.studio',
      href: 'mailto:hello@nythera.studio',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Tashkent, Uzbekistan',
      href: null,
    },
    {
      icon: Clock,
      label: 'Availability',
      value: 'UTC+5 — Working worldwide',
      href: null,
    },
  ];

  return (
    <section id="contact" className="section relative bg-elevated overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 dot-grid opacity-20" />
      <div 
        className="absolute w-[600px] h-[600px] rounded-full blur-[150px] opacity-20"
        style={{
          background: 'var(--accent)',
          top: '0',
          right: '-200px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <SectionLabel number="06" title="Get In Touch" />

        {/* Section Header */}
        <div className="mb-16">
          <Reveal>
            <h2 className="font-display text-display-lg max-w-3xl text-balance">
              Let's build something{' '}
              <span className="text-accent">extraordinary</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-body text-muted text-lg max-w-2xl mt-6">
              Have a project in mind? We'd love to hear about it. Send us a message 
              and let's start a conversation about your next big idea.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Contact Info */}
          <div className="space-y-8">
            <Reveal>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-6 group"
                  >
                    <div className="w-14 h-14 border border-border rounded-full flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
                      <info.icon className="w-5 h-5 text-muted group-hover:text-accent transition-colors" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-muted mb-1">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a 
                          href={info.href}
                          className="font-display text-xl text-text hover:text-accent transition-colors link-hover"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="font-display text-xl text-text">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="pt-8 border-t border-border">
                <p className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
                  Response Time
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full border-2 border-elevated bg-surface"
                        style={{
                          backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})`,
                          backgroundSize: 'cover',
                        }}
                      />
                    ))}
                  </div>
                  <p className="font-body text-sm text-muted">
                    We typically respond within <span className="text-accent font-medium">24 hours</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right - Contact Form */}
          <Reveal delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="relative">
                <label 
                  htmlFor="name"
                  className="block font-mono text-xs uppercase tracking-widest text-muted mb-3"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-bg border border-border px-6 py-4 font-body text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <label 
                  htmlFor="email"
                  className="block font-mono text-xs uppercase tracking-widest text-muted mb-3"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-bg border border-border px-6 py-4 font-body text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
                  placeholder="john@company.com"
                />
              </div>

              {/* Message */}
              <div className="relative">
                <label 
                  htmlFor="message"
                  className="block font-mono text-xs uppercase tracking-widest text-muted mb-3"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-bg border border-border px-6 py-4 font-body text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 px-8 font-mono text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 ${
                  submitted 
                    ? 'bg-green-600 text-white' 
                    : 'bg-accent text-text hover:bg-accent/90'
                } ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                    />
                    Sending...
                  </>
                ) : submitted ? (
                  'Message Sent ✓'
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>

              {/* Success Message */}
              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-sm text-center text-green-500"
                >
                  Thanks! We'll get back to you soon.
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
