import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Logo from '../components/Logo';
import { Badge } from '../components/ui';
import { PLANS } from '../utils/mockData';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-dark-background text-dark-on-background">
      <header className="sticky top-0 z-30 border-b border-dark-outline-variant/40 bg-dark-background/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/"><Logo /></Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-dark-on-surface-variant">
            <Link to="/features" className="hover:text-white transition-colors">Features</Link>
            <Link to="/pricing" className="text-white font-medium">Pricing</Link>
            <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-dark-on-surface-variant hover:text-white px-3 py-2">Sign in</Link>
            <Link to="/signup" className="text-sm font-semibold text-white bg-brand-purple hover:bg-brand-violet px-4 py-2 rounded-md">Get Started</Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Badge variant="primary" className="mb-4">Transparent Pricing</Badge>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            Plans that scale with your creative output
          </h1>
          <p className="mt-4 text-dark-on-surface-variant">
            Start free with zero watermarks. Upgrade to Pro or Premium anytime via Razorpay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.code}
              className={`relative p-7 rounded-lg border flex flex-col ${
                plan.highlighted
                  ? 'bg-dark-surface-container border-brand-purple shadow-xl shadow-brand-purple/20'
                  : 'bg-dark-surface-container-low border-dark-outline-variant/50'
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-brand-purple text-white text-xs font-semibold">
                  {plan.badge}
                </span>
              )}
              <h2 className="text-xl font-bold text-white">{plan.name}</h2>
              <p className="text-sm text-dark-on-surface-variant mt-1">{plan.description}</p>
              <div className="my-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white font-mono tabular-nums">
                  ₹{plan.priceINR}
                </span>
                <span className="text-sm text-dark-outline">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-dark-on-surface">
                    <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={plan.code === 'free' ? '/signup' : '/billing'}
                className={`w-full text-center py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  plan.highlighted
                    ? 'bg-brand-purple hover:bg-brand-violet text-white'
                    : 'bg-dark-surface-container-high hover:bg-dark-surface-bright text-white'
                }`}
              >
                {plan.code === 'free' ? 'Start Free' : `Upgrade to ${plan.name}`}
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
