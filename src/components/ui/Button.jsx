import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = '',
  type = 'button',
  onClick,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-input focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary: 'bg-cocoa-800 text-white hover:bg-cocoa-700 active:bg-cocoa-950 focus:ring-cocoa-800 shadow-sm',
    secondary: 'bg-cream-100 text-cocoa-950 hover:bg-cream-200 border border-cream-200 focus:ring-caramel-500',
    accent: 'bg-caramel-500 text-white hover:bg-caramel-600 focus:ring-caramel-500 shadow-sm',
    outline: 'border-2 border-cocoa-800 text-cocoa-800 hover:bg-cocoa-800 hover:text-white focus:ring-cocoa-800',
    danger: 'bg-status-danger text-white hover:opacity-90 focus:ring-status-danger shadow-sm',
    ghost: 'text-cocoa-800 hover:bg-cream-100 focus:ring-cocoa-800',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3 gap-2.5',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Memproses...</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
        </>
      )}
    </button>
  );
}
