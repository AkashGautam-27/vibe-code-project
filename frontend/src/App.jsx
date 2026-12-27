import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Loader2 } from 'lucide-react';
import Toast from './components/Toast';
import ProtectedRoute from './components/ProtectedRoute';
import { authAPI, imageAPI, paymentAPI, subscriptionAPI } from './services/api';
import { loginSuccess, logout } from './features/authSlice';
import { setImages, setPayments, setUsage } from './features/appSlice';
import { formatBytes } from './utils/format';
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
  const dispatch = useDispatch();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let active = true;
    authAPI
      .getMe()
      .then(async (res) => {
        if (active && res.data?.user) {
          dispatch(loginSuccess(res.data.user));
          const [usageRes, imagesRes, paymentsRes] = await Promise.allSettled([
            subscriptionAPI.getUsage(),
            imageAPI.listImages({ limit: 50 }),
            paymentAPI.getHistory({ limit: 50 }),
          ]);

          if (active && usageRes.status === 'fulfilled' && usageRes.value?.data?.usage) {
            const u = usageRes.value.data.usage;
            dispatch(
              setUsage({
                bgRemovalUsed: u.bgRemovalUsed,
                bgRemovalLimit: u.bgRemovalLimit,
                generalEditUsed: u.generalEditUsed,
                generalEditLimit: u.generalEditLimit,
                storageUsedMB: Math.round((u.storageUsedBytes || 0) / (1024 * 1024)),
                storageLimitMB: Math.round((u.storageLimitBytes || 0) / (1024 * 1024)),
              })
            );
          }

          if (active && imagesRes.status === 'fulfilled' && Array.isArray(imagesRes.value?.data?.images)) {
            const mappedImages = imagesRes.value.data.images.map((img) => ({
              id: img._id,
              name: img.originalName || 'image',
              operation: img.editingTool,
              originalSize: formatBytes(img.originalSize),
              processedSize: formatBytes(img.outputSize),
              dimensions: `${img.width || 0} × ${img.height || 0}`,
              format: (img.outputFormat || 'PNG').toUpperCase(),
              outputUrl: img.outputUrl,
              imageUrl: img.imageUrl,
              createdAt: new Date(img.createdAt).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              }),
              accent: 'from-brand-purple/40 to-brand-cyan/30',
            }));
            dispatch(setImages(mappedImages));
          }

          if (active && paymentsRes.status === 'fulfilled' && Array.isArray(paymentsRes.value?.data?.payments)) {
            const mappedPayments = paymentsRes.value.data.payments.map((p) => ({
              id: p.razorpayPaymentId || p.razorpayOrderId || p._id,
              date: new Date(p.createdAt).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              }),
              plan: p.subscriptionId?.plan
                ? `${p.subscriptionId.plan.charAt(0).toUpperCase() + p.subscriptionId.plan.slice(1)} Plan`
                : 'Plan',
              amount: `₹${p.amount}`,
              status: p.status === 'success' ? 'Paid' : p.status,
              method: 'Razorpay',
            }));
            dispatch(setPayments(mappedPayments));
          }
        }
      })
      .catch(() => {
        if (active) dispatch(logout());
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });
    return () => {
      active = false;
    };
  }, [dispatch]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-dark-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-brand-purple" />
      </div>
    );
  }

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
