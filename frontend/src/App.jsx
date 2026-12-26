import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Toast from './components/Toast';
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

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/editor/bg-remove" element={<BgRemoverPage />} />
        <Route path="/editor/resize" element={<ResizerPage />} />
        <Route path="/editor/compress" element={<CompressorPage />} />
        <Route path="/editor/filters" element={<FiltersPage />} />
        <Route path="/editor/convert" element={<ConverterPage />} />
        <Route path="/my-images" element={<MyImagesPage />} />
        <Route path="/billing" element={<BillingPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </>
  );
}
