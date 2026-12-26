import React from 'react';
import { Link } from 'react-router-dom';
import {
  Eraser,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  RefreshCw,
  ArrowRight,
  Check,
} from 'lucide-react';
import Logo from '../components/Logo';
import { Badge, Card } from '../components/ui';

const DETAILED_FEATURES = [
  {
    icon: Eraser,
    badge: 'AI Powered',
    title: 'AI Background Remover',
    desc: 'Separate subjects from complex backgrounds in seconds using Remove.bg accuracy.',
    benefits: ['Transparent PNG export', 'Custom solid HEX background replacement', 'Crisp hair & edge detection'],
    to: '/editor/bg-remove',
    accent: 'from-brand-purple/30 to-brand-cyan/20',
  },
  {
    icon: Maximize2,
    badge: 'Cloudinary',
    title: 'Smart Image Resizer',
    desc: 'Resize any image to exact pixel dimensions or one-click social media presets.',
    benefits: ['Aspect-ratio lock to prevent distortion', '6 social media presets', 'Fill, fit, scale, crop & thumb modes'],
    to: '/editor/resize',
    accent: 'from-brand-blue/30 to-brand-violet/20',
  },
  {
    icon: Minimize2,
    badge: 'Optimization',
    title: 'Image Compressor',
    desc: 'Dramatically reduce image weight for faster websites and Core Web Vitals.',
    benefits: ['Auto optimization & manual quality slider', 'Live original vs. compressed preview', 'Exact byte & percentage savings'],
    to: '/editor/compress',
    accent: 'from-success/25 to-brand-cyan/20',
  },
  {
    icon: SlidersHorizontal,
    badge: 'Creative',
    title: 'Pro Image Filters',
    desc: 'Apply instant artistic looks or fine-tune exposure, color, and sharpness.',
    benefits: ['Grayscale, Sepia & Vintage presets', 'Brightness, contrast, saturation & blur', 'Interactive before/after slider'],
    to: '/editor/filters',
    accent: 'from-warning/25 to-brand-purple/20',
  },
  {
    icon: RefreshCw,
    badge: 'Delivery',
    title: 'Image Format Converter',
    desc: 'Convert seamlessly between legacy and next-gen web image formats.',
    benefits: ['Supports JPG, JPEG, PNG, WEBP & AVIF', 'Automatic extension handling', 'One-click watermark-free download'],
    to: '/editor/convert',
    accent: 'from-brand-cyan/25 to-brand-blue/20',
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-dark-background text-dark-on-background">
      <header className="sticky top-0 z-30 border-b border-dark-outline-variant/40 bg-dark-background/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/"><Logo /></Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-dark-on-surface-variant">
            <Link to="/features" className="text-white font-medium">Features</Link>
            <Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-dark-on-surface-variant hover:text-white px-3 py-2">Sign in</Link>
            <Link to="/signup" className="text-sm font-semibold text-white bg-brand-purple hover:bg-brand-violet px-4 py-2 rounded-md">Get Started</Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <Badge variant="cyan" className="mb-4">5 Core Studio Tools</Badge>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            Built for speed, quality, and modern web workflows
          </h1>
          <p className="mt-4 text-dark-on-surface-variant">
            Every tool in PixelCraft AI runs directly in your browser with cloud-powered history.
          </p>
        </div>

        <div className="space-y-8">
          {DETAILED_FEATURES.map(({ icon: Icon, badge, title, desc, benefits, to, accent }, idx) => (
            <Card key={title} className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                <Badge variant="primary" className="mb-3">{badge}</Badge>
                <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
                <p className="text-sm text-dark-on-surface-variant mb-5">{desc}</p>
                <ul className="space-y-2.5 mb-6">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-sm text-dark-on-surface">
                      <Check className="w-4 h-4 text-success shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={to}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet text-white text-sm font-semibold transition-colors"
                >
                  Open {title} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className={`h-56 rounded-lg bg-gradient-to-br ${accent} border border-dark-outline-variant/40 flex items-center justify-center ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <Icon className="w-16 h-16 text-white/80" />
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
