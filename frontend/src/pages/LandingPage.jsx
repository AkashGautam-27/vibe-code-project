import React from 'react';
import { Link } from 'react-router-dom';
import {
  Eraser,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  RefreshCw,
  Check,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import Logo from '../components/Logo';
import { PLANS } from '../utils/mockData';

const FEATURES = [
  {
    icon: Eraser,
    title: 'AI Background Remover',
    desc: 'Remove backgrounds in one click with Remove.bg accuracy. Export transparent PNGs or add custom solid colors.',
    to: '/editor/bg-remove',
  },
  {
    icon: Maximize2,
    title: 'Smart Image Resizer',
    desc: 'Custom dimensions with aspect-ratio lock and presets for Instagram, YouTube, LinkedIn, and X.',
    to: '/editor/resize',
  },
  {
    icon: Minimize2,
    title: 'Image Compressor',
    desc: 'Shrink file sizes up to 85% with automatic optimization and live original vs. compressed comparisons.',
    to: '/editor/compress',
  },
  {
    icon: SlidersHorizontal,
    title: 'Pro Image Filters',
    desc: 'Apply grayscale, sepia, vintage presets or fine-tune brightness, contrast, saturation, blur, and sharpen.',
    to: '/editor/filters',
  },
  {
    icon: RefreshCw,
    title: 'Format Converter',
    desc: 'Convert seamlessly between JPG, JPEG, PNG, WEBP, and AVIF for optimal web and print delivery.',
    to: '/editor/convert',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-background text-dark-on-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-dark-outline-variant/40 bg-dark-background/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-dark-on-surface-variant">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-dark-on-surface-variant hover:text-white px-3 py-2 transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="text-sm font-semibold text-white bg-brand-purple hover:bg-brand-violet px-4 py-2 rounded-md shadow-lg shadow-brand-purple/25 transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(91,75,255,0.22),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-surface-container border border-brand-purple/40 text-xs font-medium text-dark-secondary mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Image Editing SaaS
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Transform Your Images with{' '}
            <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent">
              AI Magic
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-dark-on-surface-variant max-w-2xl mx-auto">
            Remove backgrounds, resize for every social channel, compress without quality loss,
            apply studio filters, and convert formats—all in one dark-mode creative workspace.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-brand-purple hover:bg-brand-violet text-white font-semibold shadow-xl shadow-brand-purple/30 transition-all"
            >
              Launch Studio Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-dark-surface-container hover:bg-dark-surface-container-high border border-dark-outline-variant text-white font-medium transition-colors"
            >
              Explore All 5 Tools
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-dark-outline">
            <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-dark-secondary" /> No watermarks</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-success" /> Secure Cloudinary storage</span>
            <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-dark-primary" /> Free plan available</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 sm:py-24 border-t border-dark-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-white tracking-tight">Everything you need in one workspace</h2>
            <p className="mt-3 text-dark-on-surface-variant">
              Stop juggling five ad-filled websites. PixelCraft AI unites studio-grade tools with cloud history.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc, to }) => (
              <Link
                key={title}
                to={to}
                className="group p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 hover:border-brand-purple/70 hover:bg-dark-surface-container transition-all"
              >
                <div className="w-11 h-11 rounded-md bg-brand-purple/15 text-dark-primary flex items-center justify-center mb-4 group-hover:bg-brand-purple group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-dark-on-surface-variant leading-relaxed mb-4">{desc}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-dark-secondary">
                  Open tool <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-24 border-t border-dark-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-white tracking-tight">Simple, predictable pricing</h2>
            <p className="mt-3 text-dark-on-surface-variant">
              Start free and upgrade anytime as your creative volume grows.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.code}
                className={`relative p-7 rounded-lg border flex flex-col ${
                  plan.highlighted
                    ? 'bg-dark-surface-container border-brand-purple shadow-xl shadow-brand-purple/15'
                    : 'bg-dark-surface-container-low border-dark-outline-variant/50'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-brand-purple text-white text-xs font-semibold">
                    {plan.badge}
                  </span>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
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
                  {plan.code === 'free' ? 'Start Free' : `Choose ${plan.name}`}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-outline-variant/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-dark-outline">
          <Logo />
          <p>© {new Date().getFullYear()} PixelCraft AI. Built for creators, marketers, and developers.</p>
        </div>
      </footer>
    </div>
  );
}
