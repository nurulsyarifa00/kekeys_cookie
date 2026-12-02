import React from 'react';

export function Skeleton({ className = '', variant = 'rectangular' }) {
  const variants = {
    rectangular: 'rounded-input',
    card: 'rounded-card',
    circular: 'rounded-full',
    text: 'rounded h-4',
  };

  return (
    <div
      className={`animate-pulse bg-cream-200/70 ${variants[variant] || variants.rectangular} ${className}`}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-card border border-cream-200 p-4 flex flex-col gap-3 shadow-soft">
      <Skeleton className="w-full aspect-square rounded-input" />
      <div className="flex flex-col gap-2 mt-1">
        <Skeleton className="w-3/4 h-5" />
        <Skeleton className="w-1/2 h-4" />
      </div>
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-cream-100">
        <Skeleton className="w-20 h-5" />
        <Skeleton className="w-24 h-9 rounded-input" />
      </div>
    </div>
  );
}

export function TableRowSkeleton({ cols = 5 }) {
  return (
    <tr className="border-b border-cream-200 animate-pulse">
      {Array.from({ length: cols }).map((_, idx) => (
        <td key={idx} className="py-4 px-4">
          <Skeleton className="w-full h-4" />
        </td>
      ))}
    </tr>
  );
}
