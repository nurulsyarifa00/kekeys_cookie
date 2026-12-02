import React from 'react';
import { PackageOpen } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  icon: Icon = PackageOpen,
  title = 'Tidak Ada Data',
  description = 'Belum ada data yang dapat ditampilkan untuk saat ini.',
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-card border-2 border-dashed border-cream-200 bg-cream-50/50 ${className}`}
    >
      <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center text-caramel-500 mb-4 shadow-sm">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-base sm:text-lg font-bold text-cocoa-950 mb-1">{title}</h3>
      <p className="text-xs sm:text-sm text-cocoa-700 max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
