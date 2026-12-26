import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';
import { loginSuccess } from '../features/authSlice';
import { showToast } from '../features/appSlice';
import { INITIAL_USER } from '../utils/mockData';

export default function LoginPage() {
  const [email, setEmail] = useState(INITIAL_USER.email);
  const [password, setPassword] = useState('••••••••••');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginSuccess({ ...INITIAL_USER, email }));
    dispatch(showToast({ type: 'success', message: 'Signed in successfully (Demo Mode).' }));
    navigate('/dashboard');
  };

  const handleGoogleLogin = () => {
    dispatch(loginSuccess(INITIAL_USER));
    dispatch(showToast({ type: 'success', message: 'Signed in with Google (Demo Mode).' }));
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
        <h1 className="text-2xl font-bold text-white text-center">Welcome back</h1>
        <p className="text-sm text-dark-on-surface-variant text-center mt-1 mb-6">
          Sign in to continue editing in your PixelCraft AI workspace.
        </p>

        <button
          onClick={handleGoogleLogin}
          type="button"
          className="w-full py-2.5 px-4 rounded-md bg-white hover:bg-gray-100 text-gray-900 font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors mb-5"
        >
          <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-blue-500 via-red-500 to-yellow-400 inline-block" />
          Continue with Google
        </button>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-dark-outline-variant/50" />
          <span className="text-xs text-dark-outline">or sign in with email</span>
          <div className="flex-1 h-px bg-dark-outline-variant/50" />
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-dark-outline absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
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
            Sign In <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-xs text-dark-on-surface-variant text-center mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-dark-secondary font-semibold hover:underline">
            Create one free
          </Link>
        </p>
      </div>
    </div>
  );
}
