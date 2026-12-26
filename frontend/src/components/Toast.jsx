import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { clearToast } from '../features/appSlice';

export default function Toast() {
  const dispatch = useDispatch();
  const toast = useSelector((state) => state.app.toast);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => dispatch(clearToast()), 3500);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) return null;

  const styles = {
    success: 'bg-success-container text-on-success-container border-success/40',
    error: 'bg-dark-error-container text-dark-on-error-container border-dark-error/40',
    info: 'bg-dark-surface-container-high text-dark-on-surface border-brand-purple/40',
  };

  const Icon =
    toast.type === 'error' ? AlertCircle : toast.type === 'info' ? Info : CheckCircle2;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-md border shadow-xl backdrop-blur-md transition-all max-w-sm">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-md border shadow-xl ${styles[toast.type] || styles.success}`}>
        <Icon className="w-4 h-4 shrink-0" />
        <span className="text-sm font-medium">{toast.message}</span>
        <button
          onClick={() => dispatch(clearToast())}
          className="ml-2 opacity-75 hover:opacity-100"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
