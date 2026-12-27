import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Eraser,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  RefreshCw,
  ArrowRight,
  HardDrive,
  Sparkles,
  Image as ImageIcon,
  Upload,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';

const QUICK_TOOLS = [
  { to: '/editor/bg-remove', label: 'Background Remover', desc: 'AI cutout & solid colors', icon: Eraser, color: 'from-brand-purple to-brand-violet' },
  { to: '/editor/resize', label: 'Image Resizer', desc: 'Custom & social presets', icon: Maximize2, color: 'from-brand-blue to-brand-cyan' },
  { to: '/editor/compress', label: 'Image Compressor', desc: 'Shrink size up to 85%', icon: Minimize2, color: 'from-success to-brand-cyan' },
  { to: '/editor/filters', label: 'Image Filters', desc: 'Presets & color tuning', icon: SlidersHorizontal, color: 'from-warning to-brand-purple' },
  { to: '/editor/convert', label: 'Format Converter', desc: 'JPG, PNG, WEBP, AVIF', icon: RefreshCw, color: 'from-brand-cyan to-brand-blue' },
];

export default function DashboardPage() {
  const user = useSelector((state) => state.auth.user);
  const { usage, images } = useSelector((state) => state.app);

  const bgLeft = Math.max(0, usage.bgRemovalLimit - usage.bgRemovalUsed);
  const editLeft = Math.max(0, usage.generalEditLimit - usage.generalEditUsed);
  const storagePct = Math.min(100, Math.round((usage.storageUsedMB / usage.storageLimitMB) * 100));

  return (
    <AppLayout
      title={`Welcome back, ${user?.name?.split(' ')[0] || 'Creator'}`}
      subtitle="Pick a tool below or continue from your recent images."
    >
      {/* Welcome Banner */}
      <div className="mb-6 p-5 rounded-lg bg-gradient-to-r from-brand-purple/20 via-dark-surface-container-low to-brand-cyan/10 border border-brand-purple/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white">Ready to create something amazing?</h2>
          <p className="text-xs text-dark-on-surface-variant mt-0.5">
            Current plan: <span className="text-dark-secondary font-semibold capitalize">{user?.activePlan || 'pro'}</span> • {bgLeft} AI background removals left this month.
          </p>
        </div>
        <Link
          to="/editor/bg-remove"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet text-white text-sm font-semibold shadow-md shadow-brand-purple/25 transition-colors shrink-0"
        >
          <Upload className="w-4 h-4" /> Quick Upload
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50">
          <div className="flex items-center justify-between text-dark-on-surface-variant text-xs mb-2">
            <span>AI BG Removals Left</span>
            <Sparkles className="w-4 h-4 text-dark-secondary" />
          </div>
          <p className="text-2xl font-bold text-white font-mono tabular-nums">
            {bgLeft} <span className="text-sm text-dark-outline font-normal">/ {usage.bgRemovalLimit}</span>
          </p>
        </div>

        <div className="p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50">
          <div className="flex items-center justify-between text-dark-on-surface-variant text-xs mb-2">
            <span>General Edits Left</span>
            <SlidersHorizontal className="w-4 h-4 text-dark-primary" />
          </div>
          <p className="text-2xl font-bold text-white font-mono tabular-nums">
            {editLeft} <span className="text-sm text-dark-outline font-normal">/ {usage.generalEditLimit}</span>
          </p>
        </div>

        <div className="p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50">
          <div className="flex items-center justify-between text-dark-on-surface-variant text-xs mb-2">
            <span>Saved Images</span>
            <ImageIcon className="w-4 h-4 text-success" />
          </div>
          <p className="text-2xl font-bold text-white font-mono tabular-nums">{images.length}</p>
        </div>

        <div className="p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50">
          <div className="flex items-center justify-between text-dark-on-surface-variant text-xs mb-2">
            <span>Cloud Storage</span>
            <HardDrive className="w-4 h-4 text-warning" />
          </div>
          <p className="text-2xl font-bold text-white font-mono tabular-nums">
            {usage.storageUsedMB} <span className="text-sm text-dark-outline font-normal">/ {usage.storageLimitMB} MB</span>
          </p>
          <div className="h-1.5 bg-dark-surface-container-highest rounded-full overflow-hidden mt-2">
            <div className="h-full bg-warning rounded-full" style={{ width: `${storagePct}%` }} />
          </div>
        </div>
      </div>

      {/* Quick Tools */}
      <h2 className="text-base font-semibold text-white mb-4">Quick Tools</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
        {QUICK_TOOLS.map(({ to, label, desc, icon: Icon, color }) => (
          <Link
            key={to}
            to={to}
            className="group p-4 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 hover:border-brand-purple/70 hover:bg-dark-surface-container transition-all flex flex-col"
          >
            <div className={`w-10 h-10 rounded-md bg-gradient-to-br ${color} text-white flex items-center justify-center mb-3 shadow-md`}>
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-white group-hover:text-dark-primary transition-colors">
              {label}
            </h3>
            <p className="text-xs text-dark-on-surface-variant mt-1">{desc}</p>
          </Link>
        ))}
      </div>

      {/* Recent Images */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-white">Recent Creations</h2>
        <Link
          to="/my-images"
          className="text-xs font-semibold text-dark-secondary hover:underline inline-flex items-center gap-1"
        >
          View all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.slice(0, 6).map((img) => (
          <div
            key={img.id}
            className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 overflow-hidden hover:border-dark-outline transition-colors"
          >
            <div className={`h-32 bg-gradient-to-br ${img.accent} flex items-center justify-center relative overflow-hidden`}>
              {img.outputUrl || img.imageUrl ? (
                <img
                  src={img.outputUrl || img.imageUrl}
                  alt={img.name}
                  className="w-full h-full object-contain checkerboard"
                />
              ) : (
                <ImageIcon className="w-9 h-9 text-white/60" />
              )}
              <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-dark-surface-container-lowest/80 text-[11px] font-mono text-white uppercase">
                {img.operation}
              </span>
            </div>
            <div className="p-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-medium text-white truncate">{img.name}</p>
                <p className="text-xs text-dark-outline font-mono tabular-nums mt-0.5">
                  {img.originalSize} → {img.processedSize}
                </p>
              </div>
              <span className="px-2 py-0.5 rounded bg-dark-surface-container-high text-[11px] font-mono text-dark-on-surface-variant">
                {img.format}
              </span>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
