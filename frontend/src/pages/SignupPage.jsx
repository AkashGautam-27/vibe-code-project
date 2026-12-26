import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';
import { loginSuccess } from '../features/authSlice';
import { showToast } from '../features/appSlice';
import { INITIAL_USER } from '../utils/mockData';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    const initials = name
      .split(' ')
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'PC';
    dispatch(loginSuccess({ ...INITIAL_USER, name, email, avatar: initials, activePlan: 'free' }));
    dispatch(showToast({ type: 'success', message: 'Account created! Welcome to PixelCraft AI.' }));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-dark-background flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-dark-surface-container-low border border-dark-outline-variant/60 rounded-lg p-7 sm:p-8 shadow-2xl">
        <div className="flex justify-center mb-6">
          <Link to="/">
            <Logo />
          </Link>
        </div>
        <h1 className="text-2xl font-bold text-white text-center">Create your account</h1>
        <p className="text-sm text-dark-on-surface-variant text-center mt-1 mb-6">
          Start with 5 free AI background removals every month.
        </p>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
              Full name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-dark-outline absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm text-white focus:outline-none focus:border-brand-purple"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-dark-outline absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm text-white focus:outline-none focus:border-brand-purple"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-dark-outline absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm text-white focus:outline-none focus:border-brand-purple"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            Create Account <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-xs text-dark-on-surface-variant text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-dark-secondary font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
