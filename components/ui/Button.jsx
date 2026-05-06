import React from 'react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const baseStyles = 'font-lato font-medium rounded-lg transition-all duration-200 inline-flex items-center gap-2 justify-center';

  const variants = {
    primary: 'bg-brown-dark text-cream hover:bg-brown-mid',
    secondary: 'border-2 border-brown-dark text-brown-dark hover:bg-brown-dark hover:text-cream',
    outline: 'border-2 border-amber-warm text-amber-warm hover:bg-amber-warm hover:text-brown-dark',
    ghost: 'text-brown-dark hover:bg-surface2',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    full: 'w-full px-4 py-3',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
