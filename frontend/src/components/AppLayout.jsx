import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  LayoutDashboard,
  Eraser,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  RefreshCw,
  Images,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
  Bell,
} from 'lucide-react';
import Logo from './Logo';
import { logout } from '../features/authSlice';
import { authAPI } from '../services/api';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/editor/bg-remove', label: 'Background Remover', icon: Eraser },
  { to: '/editor/resize', label: 'Image Resizer', icon: Maximize2 },
  { to: '/editor/compress', label: 'Image Compressor', icon: Minimize2 },
  { to: '/editor/filters', label: 'Image Filters', icon: SlidersHorizontal },
  { to: '/editor/convert', label: 'Format Converter', icon: RefreshCw },
  { to: '/my-images', label: 'My Images', icon: Images },
  { to: '/billing', label: 'Subscription & Billing', icon: CreditCard },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function AppLayout({ title, subtitle, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const usage = useSelector((state) => state.app.usage);

  const creditsLeft = Math.max(0, usage.bgRemovalLimit - usage.bgRemovalUsed);
  const creditPercent = Math.min(100, Math.round((usage.bgRemovalUsed / usage.bgRemovalLimit) * 100));

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // Clear local state regardless
    }
    dispatch(logout());
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-dark-surface-container-low border-r border-dark-outline-variant/50 w-64">
      <div className="h-16 px-5 flex items-center justify-between border-b border-dark-outline-variant/40">
        <Link to="/" onClick={() => setMobileOpen(false)}>
          <Logo />
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden text-dark-on-surface-variant hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-brand-purple text-white shadow-md shadow-brand-purple/25'
                  : 'text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-white'
              }`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Usage Card */}
      <div className="p-3">
        <div className="p-3.5 rounded-md bg-dark-surface-container border border-dark-outline-variant/50">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-dark-on-surface-variant font-medium flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-dark-secondary" />
              AI Credits
            </span>
            <span className="font-mono text-white tabular-nums">
              {creditsLeft}/{usage.bgRemovalLimit}
            </span>
          </div>
          <div className="h-1.5 bg-dark-surface-container-highest rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full transition-all"
              style={{ width: `${creditPercent}%` }}
            />
          </div>
          <Link
            to="/billing"
            className="block w-full text-center text-xs font-semibold py-1.5 rounded bg-brand-purple/20 text-dark-primary hover:bg-brand-purple hover:text-white transition-colors"
          >
            Upgrade Plan
          </Link>
        </div>
      </div>

      {/* User Footer */}
      <div className="p-3 border-t border-dark-outline-variant/40 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-purple to-brand-cyan flex items-center justify-center text-xs font-bold text-white shrink-0">
          {user?.avatar?.startsWith('http') ? (
            <img src={user.avatar} alt={user?.name || 'User'} className="w-full h-full rounded-full object-cover" />
          ) : (
            (user?.name || 'U').slice(0, 2).toUpperCase()
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-white truncate">{user?.name || 'User'}</p>
          <p className="text-xs text-dark-outline capitalize truncate">
            {user?.subscription?.plan || user?.activePlan || 'free'} plan
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="text-dark-outline hover:text-dark-error transition-colors"
          title="Sign out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-dark-background text-dark-on-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30 w-64">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="relative z-50">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 px-4 sm:px-6 bg-dark-background/85 backdrop-blur-md border-b border-dark-outline-variant/40 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-md text-dark-on-surface-variant hover:bg-dark-surface-container-high"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg font-semibold text-white truncate">{title}</h1>
              {subtitle && (
                <p className="text-xs text-dark-on-surface-variant truncate hidden sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant/50 text-xs font-mono text-dark-secondary tabular-nums">
              {creditsLeft} AI credits left
            </span>
            <button
              type="button"
              className="relative p-2 rounded-md text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-white transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-cyan" />
            </button>
            <Link
              to="/settings"
              className="w-8 h-8 rounded-full bg-brand-purple/25 border border-brand-purple/40 text-dark-primary flex items-center justify-center text-xs font-bold hover:bg-brand-purple hover:text-white transition-colors"
            >
              {user?.avatar?.startsWith('http') ? (
                <img src={user.avatar} alt={user?.name || 'User'} className="w-full h-full rounded-full object-cover" />
              ) : (
                (user?.name || 'U').slice(0, 2).toUpperCase()
              )}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
