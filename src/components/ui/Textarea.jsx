import React from 'react';

export default function Textarea({
  label,
  id,
  name,
  placeholder,
  value,
  onChange,
  error,
  helperText,
  rows = 3,
  disabled = false,
  required = false,
  className = '',
  ...props
}) {
  const inputId = id || name;

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-cocoa-950 flex items-center gap-1">
          {label}
          {required && <span className="text-status-danger">*</span>}
        </label>
      )}

      <textarea
        id={inputId}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`w-full rounded-input border bg-white text-cocoa-950 text-sm placeholder:text-gray-400 transition-colors duration-150 py-2.5 px-3.5 focus:outline-none focus:ring-2 disabled:bg-cream-100 disabled:cursor-not-allowed ${
          error
            ? 'border-status-danger focus:ring-status-danger/20 focus:border-status-danger'
            : 'border-cream-200 hover:border-caramel-500/50 focus:border-caramel-500 focus:ring-caramel-500/20'
        }`}
        {...props}
      />

      {error ? (
        <p className="text-xs text-status-danger font-medium mt-0.5">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-cocoa-700/80 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  );
}
