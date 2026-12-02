import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  const { id, type = 'info', message, title } = toast;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-status-success shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-status-danger shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-status-warning shrink-0" />,
    info: <Info className="w-5 h-5 text-status-info shrink-0" />,
  };

  const borders = {
    success: 'border-l-4 border-l-status-success',
    error: 'border-l-4 border-l-status-danger',
    warning: 'border-l-4 border-l-status-warning',
    info: 'border-l-4 border-l-status-info',
  };

  return (
    <div
      className={`flex items-start gap-3 w-80 sm:w-96 bg-white p-4 rounded-input shadow-medium border border-cream-200 ${borders[type]} animate-slide-in pointer-events-auto`}
      role="alert"
    >
      {icons[type] || icons.info}
      <div className="flex-1 min-w-0">
        {title && <h5 className="text-xs font-bold text-cocoa-950 uppercase tracking-wider">{title}</h5>}
        <p className="text-xs text-cocoa-800 leading-snug mt-0.5">{message}</p>
      </div>
      <button
        onClick={() => onDismiss(id)}
        className="text-cocoa-700/60 hover:text-cocoa-950 p-0.5 rounded transition-colors"
        aria-label="Tutup notifikasi"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
