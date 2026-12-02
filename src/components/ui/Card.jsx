import React from 'react';

export default function Card({
  children,
  className = '',
  variant = 'white',
  padding = 'normal',
  hover = false,
  ...props
}) {
  const variants = {
    white: 'bg-white border border-cream-200 text-cocoa-950',
    cream: 'bg-cream-100 border border-cream-200 text-cocoa-950',
    cocoa: 'bg-cocoa-800 text-white border border-cocoa-700',
    outline: 'bg-transparent border border-cream-200 text-cocoa-950',
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-3 sm:p-4',
    normal: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div
      className={`rounded-card shadow-soft transition-all duration-200 ${variants[variant] || variants.white} ${
        paddings[padding] || paddings.normal
      } ${hover ? 'hover:shadow-medium hover:-translate-y-0.5' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
