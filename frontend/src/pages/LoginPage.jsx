import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Mail, Lock, ArrowRight, Loader2, Eye, EyeOff } from 'lucide-react';
import Logo from '../components/Logo';
import { loginSuccess } from '../features/authSlice';
import { showToast } from '../features/appSlice';
import { authAPI } from '../services/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.login({ email, password });
      dispatch(loginSuccess(res.data?.user));
      dispatch(showToast({ type: 'success', message: 'Signed in successfully.' }));
      navigate('/dashboard');
    } catch (err) {
      dispatch(showToast({ type: 'error', message: err.message || 'Invalid email or password.' }));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = authAPI.googleAuthUrl;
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
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-10 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm text-white focus:outline-none focus:border-brand-purple"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-outline hover:text-white transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Sign In <ArrowRight className="w-4 h-4" /></>}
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
