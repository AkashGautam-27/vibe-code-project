import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import Logo from '../components/Logo';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-dark-background text-dark-on-background flex flex-col items-center justify-center p-6 text-center">
      <Link to="/" className="mb-8">
        <Logo />
      </Link>
      <div className="w-16 h-16 rounded-xl bg-dark-surface-container border border-dark-outline-variant/60 flex items-center justify-center mb-5 text-dark-secondary">
        <Compass className="w-8 h-8" />
      </div>
      <p className="font-mono text-sm text-dark-primary font-semibold mb-2">404</p>
      <h1 className="text-3xl font-bold text-white tracking-tight">Page not found</h1>
      <p className="text-sm text-dark-on-surface-variant max-w-md mt-2 mb-7">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet text-white text-sm font-semibold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>
    </div>
  );
}
