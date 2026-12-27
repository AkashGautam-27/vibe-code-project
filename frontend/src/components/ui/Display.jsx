import React from 'react';

const BADGE_STYLES = {
  primary: 'bg-brand-purple/20 text-dark-primary border-brand-purple/40',
  cyan: 'bg-brand-cyan/15 text-dark-secondary border-brand-cyan/40',
  success: 'bg-success-container text-on-success-container border-success/40',
  warning: 'bg-warning-container text-on-warning-container border-warning/40',
  error: 'bg-dark-error-container text-dark-on-error-container border-dark-error/40',
  neutral: 'bg-dark-surface-container-high text-dark-on-surface-variant border-dark-outline-variant/40',
};

export function Badge({ children, variant = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${BADGE_STYLES[variant] || BADGE_STYLES.neutral} ${className}`}
    >
      {children}
    </span>
  );
}

export function Avatar({ initials = 'PC', src = '', alt = 'User avatar', size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
  };
  const imageUrl = src || (typeof initials === 'string' && initials.startsWith('http') ? initials : '');
  return (
    <div
      className={`rounded-full overflow-hidden bg-gradient-to-br from-brand-purple to-brand-cyan text-white font-bold flex items-center justify-center shrink-0 ${sizes[size] || sizes.md} ${className}`}
    >
      {imageUrl ? (
        <img src={imageUrl} alt={alt} className="w-full h-full object-cover" />
      ) : (
        initials
      )}
    </div>
  );
}

export function Card({ children, className = '' }) {
  return (
    <div
      className={`p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 ${className}`}
    >
      {children}
    </div>
  );
}

export function ProgressBar({ value = 0, max = 100, color = 'from-brand-purple to-brand-cyan' }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / (max || 1)) * 100)));
  return (
    <div className="h-2 bg-dark-surface-container-highest rounded-full overflow-hidden">
      <div
        className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-200`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
