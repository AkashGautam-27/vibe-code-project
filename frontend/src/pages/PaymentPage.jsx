import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShieldCheck, Lock, Loader2, ArrowLeft } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { PLANS } from '../utils/mockData';
import { recordPayment, showToast } from '../features/appSlice';
import { updateActivePlan } from '../features/authSlice';

export default function PaymentPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const selectedCode = useSelector((state) => state.app.selectedPlanForCheckout);
  const plan = PLANS.find((p) => p.code === selectedCode) || PLANS[1];
  const [method, setMethod] = useState('upi');
  const [paying, setPaying] = useState(false);

  const handlePay = (e) => {
    e.preventDefault();
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      dispatch(updateActivePlan(plan.code));
      dispatch(
        recordPayment({
          id: `pay_RZP${Math.floor(10000 + Math.random() * 90000)}`,
          date: 'Dec 26, 2026',
          plan: `${plan.name} Plan`,
          planCode: plan.code,
          amount: `₹${plan.priceINR}`,
          status: 'Paid',
          method: method === 'upi' ? 'UPI' : 'Card •••• 4242',
        })
      );
      dispatch(showToast({ type: 'success', message: `${plan.name} plan activated!` }));
      navigate('/billing');
    }, 1000);
  };

  return (
    <AppLayout
      title="Checkout"
      subtitle="Complete your subscription securely via Razorpay (Demo Mode)."
    >
      <button
        onClick={() => navigate('/billing')}
        className="mb-5 inline-flex items-center gap-1.5 text-xs font-medium text-dark-on-surface-variant hover:text-white"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Plans
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 max-w-4xl">
        <form
          onSubmit={handlePay}
          className="p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 space-y-5"
        >
          <h3 className="text-base font-semibold text-white">Select Payment Method</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'upi', label: 'UPI (GPay / PhonePe)' },
              { id: 'card', label: 'Credit / Debit Card' },
            ].map((m) => (
              <button
                type="button"
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`p-3 rounded-md border text-sm font-medium text-left transition-colors ${
                  method === m.id
                    ? 'border-brand-purple bg-brand-purple/15 text-white'
                    : 'border-dark-outline-variant/50 bg-dark-surface-container text-dark-on-surface-variant'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {method === 'upi' ? (
            <div>
              <label className="block text-xs text-dark-on-surface-variant mb-1.5">UPI ID</label>
              <input
                type="text"
                required
                defaultValue="aarav@okicici"
                className="w-full px-3 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm text-white"
              />
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dark-on-surface-variant mb-1.5">Card Number</label>
                <input
                  type="text"
                  required
                  defaultValue="4242 •••• •••• 4242"
                  className="w-full px-3 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm font-mono text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  defaultValue="09/29"
                  placeholder="MM/YY"
                  className="px-3 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm font-mono text-white"
                />
                <input
                  type="text"
                  required
                  defaultValue="123"
                  placeholder="CVV"
                  className="px-3 py-2.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm font-mono text-white"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={paying}
            className="w-full py-3 rounded-md bg-brand-purple hover:bg-brand-violet text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            {paying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Verifying Payment…
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" /> Pay ₹{plan.priceINR} with Razorpay
              </>
            )}
          </button>
          <p className="text-[11px] text-dark-outline flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-success" />
            256-bit SSL encrypted • Demo mode (no real charge)
          </p>
        </form>

        <aside className="p-6 rounded-lg bg-dark-surface-container border border-dark-outline-variant/50 h-fit space-y-4">
          <h3 className="text-base font-semibold text-white">Order Summary</h3>
          <div className="flex justify-between text-sm">
            <span className="text-dark-on-surface-variant">{plan.name} Plan (Monthly)</span>
            <span className="font-mono text-white">₹{plan.priceINR}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-dark-on-surface-variant">GST (Included)</span>
            <span className="font-mono text-white">₹0</span>
          </div>
          <div className="pt-3 border-t border-dark-outline-variant/50 flex justify-between text-base font-bold">
            <span className="text-white">Total Due</span>
            <span className="font-mono text-dark-secondary">₹{plan.priceINR}</span>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
