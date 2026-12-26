import React from 'react';

export function Input({ label, error, className = '', ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
          {label}
        </label>
      )}
      <input
        className={`w-full px-3 py-2.5 rounded-md bg-dark-surface-container border text-sm text-white placeholder:text-dark-outline focus:outline-none focus:border-brand-purple transition-colors ${
          error ? 'border-dark-error' : 'border-dark-outline-variant'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-dark-error">{error}</p>}
    </div>
  );
}

export function Textarea({ label, error, className = '', rows = 3, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
          {label}
        </label>
      )}
      <textarea
        rows={rows}
        className={`w-full px-3 py-2.5 rounded-md bg-dark-surface-container border text-sm text-white placeholder:text-dark-outline focus:outline-none focus:border-brand-purple transition-colors ${
          error ? 'border-dark-error' : 'border-dark-outline-variant'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-dark-error">{error}</p>}
    </div>
  );
}

export function Select({ label, options = [], className = '', ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
          {label}
        </label>
      )}
      <select
        className={`w-full px-3 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm text-white focus:outline-none focus:border-brand-purple ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2.5 text-sm text-white"
    >
      <span
        className={`w-10 h-5 rounded-full p-0.5 transition-colors flex items-center ${
          checked ? 'bg-brand-purple' : 'bg-dark-surface-container-highest'
        }`}
      >
        <span
          className={`w-4 h-4 rounded-full bg-white transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </span>
      {label && <span>{label}</span>}
    </button>
  );
}

export function Checkbox({ checked, onChange, label }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-dark-on-surface cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-dark-outline-variant bg-dark-surface-container text-brand-purple focus:ring-brand-purple"
      />
      {label && <span>{label}</span>}
    </label>
  );
}
