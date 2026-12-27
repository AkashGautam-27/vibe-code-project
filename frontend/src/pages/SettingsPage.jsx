import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Save, Eye, EyeOff, LogOut, Trash2, Shield, Bell, User } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { Avatar, Badge, Button, Card, ConfirmDialog, Input, Select, Switch } from '../components/ui';
import { logout, updateProfile } from '../features/authSlice';
import { showToast } from '../features/appSlice';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  // Profile
  const [name, setName] = useState(user?.name || 'Aarav Sharma');
  const [email] = useState(user?.email || 'aarav.sharma@pixelcraft.ai');

  // Preferences
  const [themePref, setThemePref] = useState(() => localStorage.getItem('pixelcraft-theme') || 'dark');
  const [language, setLanguage] = useState('en');

  const applyTheme = (value) => {
    setThemePref(value);
    localStorage.setItem('pixelcraft-theme', value);
    const root = document.documentElement;
    if (value === 'dark') {
      root.classList.add('dark');
    } else if (value === 'light') {
      root.classList.remove('dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.toggle('dark', prefersDark);
    }
    dispatch(showToast({ type: 'success', message: `Theme changed to ${value}.` }));
  };

  // Security
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState('');

  // Notifications
  const [notifs, setNotifs] = useState({
    email: true,
    product: true,
    promo: false,
    processing: true,
  });

  // Modals
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const pwStrength =
    newPw.length === 0 ? 0 : newPw.length < 6 ? 1 : newPw.length < 10 ? 2 : 3;
  const pwLabels = ['', 'Weak', 'Medium', 'Strong'];
  const pwColors = ['', 'bg-dark-error', 'bg-warning', 'bg-success'];

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const initials = name
      .split(' ')
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'PC';
    dispatch(updateProfile({ name, avatar: initials }));
    dispatch(showToast({ type: 'success', message: 'Profile updated (mock).' }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!currentPw || newPw.length < 6) {
      setPwError('New password must be at least 6 characters.');
      return;
    }
    if (newPw !== confirmPw) {
      setPwError('Passwords do not match.');
      return;
    }
    setPwError('');
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    dispatch(showToast({ type: 'info', message: 'Password validated locally (demo mode).' }));
  };

  const handleLogout = () => {
    setLogoutOpen(false);
    dispatch(logout());
    navigate('/login');
  };

  const handleDeleteAccount = () => {
    setDeleteOpen(false);
    dispatch(logout());
    dispatch(showToast({ type: 'info', message: 'Account deletion simulated (mock).' }));
    navigate('/');
  };

  return (
    <AppLayout title="Profile & Settings" subtitle="Manage your profile, preferences, security, and notifications.">
      <div className="max-w-3xl space-y-6">
        {/* User Profile */}
        <Card>
          <div className="flex items-center gap-2 mb-5">
            <User className="w-4 h-4 text-dark-secondary" />
            <h2 className="text-base font-semibold text-white">User Profile</h2>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <Avatar
                src={user?.avatar?.startsWith('http') ? user.avatar : ''}
                initials={(user?.name || 'U').slice(0, 2).toUpperCase()}
                alt={user?.name || 'User'}
                size="lg"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-white">{user?.name}</h3>
                  <Badge variant="primary" className="capitalize">{user?.subscription?.plan || user?.activePlan || 'free'} plan</Badge>
                </div>
                <p className="text-xs text-dark-outline mt-0.5">
                  Member since {user?.memberSince || ''}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Email Address (Read-only)"
                value={email}
                readOnly
                className="opacity-70 cursor-not-allowed"
              />
            </div>

            <Button type="submit" size="sm">
              <Save className="w-4 h-4" /> Save Profile
            </Button>
          </form>
        </Card>

        {/* Account Preferences */}
        <Card className="space-y-4">
          <h2 className="text-base font-semibold text-white">Account Preferences</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Theme"
              value={themePref}
              onChange={(e) => applyTheme(e.target.value)}
              options={[
                { value: 'dark', label: 'Dark (Recommended)' },
                { value: 'light', label: 'Light' },
                { value: 'system', label: 'System Default' },
              ]}
            />
            <Select
              label="Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              options={[
                { value: 'en', label: 'English' },
                { value: 'hi', label: 'Hindi' },
              ]}
            />
          </div>
        </Card>

        {/* Security Settings */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-dark-primary" />
              <h2 className="text-base font-semibold text-white">Security & Password</h2>
            </div>
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="text-xs inline-flex items-center gap-1 text-dark-on-surface-variant hover:text-white"
            >
              {showPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showPw ? 'Hide' : 'Show'}
            </button>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <Input
              label="Current Password"
              type={showPw ? 'text' : 'password'}
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Input
                  label="New Password"
                  type={showPw ? 'text' : 'password'}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                />
                {newPw && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-dark-surface-container-highest overflow-hidden">
                      <div className={`h-full ${pwColors[pwStrength]} transition-all`} style={{ width: `${pwStrength * 33.3}%` }} />
                    </div>
                    <span className="text-[11px] font-mono text-dark-on-surface-variant">{pwLabels[pwStrength]}</span>
                  </div>
                )}
              </div>
              <Input
                label="Confirm New Password"
                type={showPw ? 'text' : 'password'}
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                error={pwError}
              />
            </div>
            <Button type="submit" variant="secondary" size="sm">
              Update Password (Mock)
            </Button>
          </form>
        </Card>

        {/* Notifications */}
        <Card className="space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-dark-secondary" />
            <h2 className="text-base font-semibold text-white">Notifications</h2>
          </div>
          <div className="space-y-3">
            {[
              { key: 'email', label: 'Email notifications' },
              { key: 'product', label: 'Product updates & new tools' },
              { key: 'promo', label: 'Promotional offers' },
              { key: 'processing', label: 'Processing completion alerts' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between py-1">
                <span className="text-sm text-dark-on-surface">{item.label}</span>
                <Switch
                  checked={notifs[item.key]}
                  onChange={(val) => setNotifs((prev) => ({ ...prev, [item.key]: val }))}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Account Management */}
        <Card className="border-dark-error/30 space-y-4">
          <h2 className="text-base font-semibold text-white">Account Management</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" size="sm" onClick={() => setLogoutOpen(true)}>
              <LogOut className="w-4 h-4" /> Log Out
            </Button>
            <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>
              <Trash2 className="w-4 h-4" /> Delete Account
            </Button>
          </div>
        </Card>
      </div>

      <ConfirmDialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={handleLogout}
        title="Log Out?"
        message="You will be returned to the login page in this demo session."
        confirmLabel="Log Out"
      />
      <ConfirmDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Account?"
        message="This action is permanent once connected to the backend. In demo mode, it only signs you out."
        confirmLabel="Delete Account"
      />
    </AppLayout>
  );
}
