import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Toast from './components/Toast';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import BgRemoverPage from './pages/BgRemoverPage';
import ResizerPage from './pages/ResizerPage';
import CompressorPage from './pages/CompressorPage';
import FiltersPage from './pages/FiltersPage';
import ConverterPage from './pages/ConverterPage';
import MyImagesPage from './pages/MyImagesPage';
import BillingPage from './pages/BillingPage';
import PaymentPage from './pages/PaymentPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected App Routes (mock auth state) */}
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/editor/bg-remove" element={<ProtectedRoute><BgRemoverPage /></ProtectedRoute>} />
        <Route path="/editor/resize" element={<ProtectedRoute><ResizerPage /></ProtectedRoute>} />
        <Route path="/editor/compress" element={<ProtectedRoute><CompressorPage /></ProtectedRoute>} />
        <Route path="/editor/filters" element={<ProtectedRoute><FiltersPage /></ProtectedRoute>} />
        <Route path="/editor/convert" element={<ProtectedRoute><ConverterPage /></ProtectedRoute>} />
        <Route path="/my-images" element={<ProtectedRoute><MyImagesPage /></ProtectedRoute>} />
        <Route path="/billing" element={<ProtectedRoute><BillingPage /></ProtectedRoute>} />
        <Route path="/payment" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Toast />
    </>
  );
}
