import React from 'react';
import { X, Loader2, Inbox, AlertCircle } from 'lucide-react';
import Button from './Button';

export function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/60 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-dark-outline-variant/40 flex items-center justify-between">
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <button
            onClick={onClose}
            className="text-dark-outline hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
        {footer && (
          <div className="px-5 py-3 border-t border-dark-outline-variant/40 flex justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function ConfirmDialog({ open, onClose, onConfirm, title = 'Confirm Action', message, confirmLabel = 'Confirm' }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-sm text-dark-on-surface-variant">{message}</p>
    </Modal>
  );
}

export function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3 text-dark-on-surface-variant">
      <Loader2 className="w-7 h-7 animate-spin text-brand-purple" />
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function Skeleton({ className = 'h-4 w-full' }) {
  return <div className={`animate-pulse rounded bg-dark-surface-container-high ${className}`} />;
}

export function EmptyState({ icon: Icon = Inbox, title = 'Nothing here yet', description, action }) {
  return (
    <div className="py-16 px-4 text-center rounded-lg bg-dark-surface-container-low border border-dashed border-dark-outline-variant">
      <Icon className="w-10 h-10 text-dark-outline mx-auto mb-3" />
      <h3 className="text-base font-semibold text-white">{title}</h3>
      {description && <p className="text-sm text-dark-on-surface-variant mt-1 max-w-md mx-auto">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div className="py-12 px-4 text-center rounded-lg bg-dark-error-container/20 border border-dark-error/40">
      <AlertCircle className="w-9 h-9 text-dark-error mx-auto mb-2.5" />
      <h3 className="text-base font-semibold text-white">{title}</h3>
      {message && <p className="text-sm text-dark-on-error-container/90 mt-1">{message}</p>}
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry} className="mt-4">
          Try Again
        </Button>
      )}
    </div>
  );
}
