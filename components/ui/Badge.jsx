import React from 'react';

export function Badge({ children, variant = 'brown', size = 'md', className = '' }) {
  const variants = {
    brown: 'bg-brown-dark text-cream',
    amber: 'bg-amber-warm text-brown-dark',
    cream: 'bg-cream text-brown-dark border border-brown-dark',
    success: 'bg-green-100 text-green-800',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span
      className={`inline-block rounded-full font-medium ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
