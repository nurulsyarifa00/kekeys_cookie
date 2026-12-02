import React from 'react';

export default function Select({
  label,
  id,
  name,
  value,
  onChange,
  options = [],
  error,
  helperText,
  disabled = false,
  required = false,
  className = '',
  placeholder,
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

      <div className="relative">
        <select
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`w-full appearance-none rounded-input border bg-white text-cocoa-950 text-sm transition-colors duration-150 py-2.5 px-3.5 pr-9 focus:outline-none focus:ring-2 disabled:bg-cream-100 disabled:cursor-not-allowed ${
            error
              ? 'border-status-danger focus:ring-status-danger/20 focus:border-status-danger'
              : 'border-cream-200 hover:border-caramel-500/50 focus:border-caramel-500 focus:ring-caramel-500/20'
          }`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-cocoa-700">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </div>
      </div>

      {error ? (
        <p className="text-xs text-status-danger font-medium mt-0.5">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-cocoa-700/80 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  );
}
