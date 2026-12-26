import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Save, Sun, Moon } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { updateProfile } from '../features/authSlice';
import { showToast, toggleTheme } from '../features/appSlice';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const theme = useSelector((state) => state.app.theme);
  const [name, setName] = useState(user?.name || 'Aarav Sharma');
  const [email] = useState(user?.email || 'aarav.sharma@pixelcraft.ai');

  const handleSave = (e) => {
    e.preventDefault();
    dispatch(updateProfile({ name }));
    dispatch(showToast({ type: 'success', message: 'Profile updated successfully.' }));
  };

  return (
    <AppLayout title="Settings" subtitle="Manage your profile, appearance, and workspace preferences.">
      <div className="max-w-2xl space-y-6">
        <form
          onSubmit={handleSave}
          className="p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 space-y-5"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-purple to-brand-cyan flex items-center justify-center text-lg font-bold text-white">
              {user?.avatar || 'AS'}
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">{user?.name}</h3>
              <p className="text-xs text-dark-outline">Member since {user?.memberSince || 'March 2026'}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm text-white focus:outline-none focus:border-brand-purple"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
                Email Address (Read-only)
              </label>
              <input
                type="email"
                readOnly
                value={email}
                className="w-full px-3 py-2.5 rounded-md bg-dark-surface-container/60 border border-dark-outline-variant/50 text-sm text-dark-outline cursor-not-allowed"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet text-white font-semibold text-sm transition-colors"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </form>

        <div className="p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">Theme Preference</h3>
            <p className="text-xs text-dark-on-surface-variant mt-0.5">
              Dark mode is optimized for accurate color preview during editing.
            </p>
          </div>
          <button
            onClick={() => dispatch(toggleTheme())}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-xs font-semibold text-white hover:bg-dark-surface-bright"
          >
            {theme === 'dark' ? <Moon className="w-4 h-4 text-dark-secondary" /> : <Sun className="w-4 h-4 text-warning" />}
            {theme === 'dark' ? 'Dark' : 'Light'}
          </button>
        </div>
      </div>
    </AppLayout>
  );
}
