import React from 'react';

export default function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  className = '',
}) {
  const variants = {
    success: 'bg-[#EBF7F0] text-[#287A55] border-[#BBE5CE]',
    warning: 'bg-[#FEF6E7] text-[#B7791F] border-[#FBDCA3]',
    danger: 'bg-[#FDF2F0] text-[#B54738] border-[#F7C6C0]',
    info: 'bg-[#EEF4F8] text-[#426B8A] border-[#C3D7E5]',
    caramel: 'bg-[#FAF3EB] text-[#A37042] border-[#E8D2BE]',
    neutral: 'bg-cream-100 text-cocoa-700 border-cream-200',
    primary: 'bg-cocoa-800 text-white border-cocoa-700',
  };

  const dotColors = {
    success: 'bg-[#287A55]',
    warning: 'bg-[#B7791F]',
    danger: 'bg-[#B54738]',
    info: 'bg-[#426B8A]',
    caramel: 'bg-[#B98252]',
    neutral: 'bg-cocoa-700',
    primary: 'bg-white',
  };

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5 gap-1 font-medium',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-sm px-3 py-1.5 gap-2 font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border select-none ${
        variants[variant] || variants.neutral
      } ${sizes[size] || sizes.md} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant] || 'bg-current'}`} />}
      {children}
    </span>
  );
}
