import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary: 'bg-brand-purple hover:bg-brand-violet text-white shadow-md shadow-brand-purple/25',
  secondary: 'bg-dark-surface-container-high hover:bg-dark-surface-bright text-white border border-dark-outline-variant/60',
  outline: 'bg-transparent border border-dark-outline-variant hover:border-brand-purple text-dark-on-surface hover:text-white',
  ghost: 'bg-transparent hover:bg-dark-surface-container-high text-dark-on-surface-variant hover:text-white',
  danger: 'bg-dark-error-container hover:bg-red-800 text-dark-on-error-container border border-dark-error/40',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-xs rounded-md',
  md: 'px-4 py-2.5 text-sm rounded-md',
  lg: 'px-6 py-3 text-base rounded-md',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-brand-purple/60 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
