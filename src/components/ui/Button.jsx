
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  icon = true,
  href,
  onClick,
  className = '' 
}) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-mono text-sm uppercase tracking-wider transition-all duration-300 rounded-none';
  
  const variants = {
    primary: 'bg-accent text-text hover:bg-accent/90 px-8 py-4',
    secondary: 'bg-transparent border border-text/20 text-text hover:border-accent hover:text-accent px-8 py-4',
    ghost: 'bg-transparent text-text hover:text-accent px-4 py-2',
  };

  const sizes = {
    sm: 'text-xs px-6 py-3',
    md: 'text-sm px-8 py-4',
    lg: 'text-base px-10 py-5',
  };

  const Component = href ? motion.a : motion.button;
  
  return (
    <Component
      href={href}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
      {icon && <ArrowUpRight className="w-4 h-4" />}
    </Component>
  );
}
