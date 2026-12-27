import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShieldCheck, Lock, Loader2, ArrowLeft } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { PLANS } from '../utils/mockData';
import { paymentAPI } from '../services/api';
import { recordPayment, showToast } from '../features/appSlice';
import { updateActivePlan } from '../features/authSlice';

export default function PaymentPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const selectedCode = useSelector((state) => state.app.selectedPlanForCheckout);
  const plan = PLANS.find((p) => p.code === selectedCode) || PLANS[1];

  const [billingCycle, setBillingCycle] = useState('monthly');
  const [paying, setPaying] = useState(false);

  const displayAmount =
    billingCycle === 'yearly' ? Math.round(plan.priceINR * 12 * 0.8) : plan.priceINR;

  const handleRazorpayPay = async () => {
    if (!window.Razorpay) {
      dispatch(
        showToast({
          type: 'error',
          message: 'Razorpay Checkout SDK failed to load. Please refresh the page.',
        })
      );
      return;
    }

    setPaying(true);
    try {
      const orderRes = await paymentAPI.createOrder({
        plan: plan.code,
        billingCycle,
      });

      const { orderId, amount, currency, keyId } = orderRes.data;

      const options = {
        key: keyId,
        amount,
        currency,
        name: 'PixelCraft AI',
        description: `${plan.name} Plan (${billingCycle})`,
        order_id: orderId,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
        },
        theme: {
          color: '#5B4BFF',
        },
        handler: async (response) => {
          try {
            const verifyRes = await paymentAPI.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            const verifiedPayment = verifyRes.data?.payment;
            dispatch(updateActivePlan(plan.code));
            dispatch(
              recordPayment({
                id: verifiedPayment?.razorpayPaymentId || response.razorpay_payment_id,
                date: new Date().toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                }),
                plan: `${plan.name} Plan`,
                planCode: plan.code,
                amount: `₹${displayAmount}`,
                status: 'Paid',
                method: 'Razorpay',
              })
            );
            dispatch(
              showToast({
                type: 'success',
                message: `Payment verified! ${plan.name} plan activated.`,
              })
            );
            navigate('/billing');
          } catch (verifyErr) {
            dispatch(
              showToast({
                type: 'error',
                message: verifyErr.message || 'Payment verification failed.',
              })
            );
          } finally {
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            setPaying(false);
            dispatch(showToast({ type: 'info', message: 'Payment cancelled.' }));
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        setPaying(false);
        dispatch(
          showToast({
            type: 'error',
            message: resp.error?.description || 'Payment failed. Please try again.',
          })
        );
      });
      rzp.open();
    } catch (err) {
      setPaying(false);
      dispatch(
        showToast({
          type: 'error',
          message: err.message || 'Could not initiate Razorpay checkout.',
        })
      );
    }
  };

  return (
    <AppLayout
      title="Checkout"
      subtitle="Complete your subscription securely via Razorpay."
    >
      <button
        onClick={() => navigate('/billing')}
        className="mb-5 inline-flex items-center gap-1.5 text-xs font-medium text-dark-on-surface-variant hover:text-white"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Plans
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 max-w-4xl">
        <div className="p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 space-y-5">
          <h3 className="text-base font-semibold text-white">Select Billing Cycle</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'monthly', label: 'Monthly', sub: `₹${plan.priceINR} / month` },
              {
                id: 'yearly',
                label: 'Yearly (Save 20%)',
                sub: `₹${Math.round(plan.priceINR * 12 * 0.8)} / year`,
              },
            ].map((cycle) => (
              <button
                type="button"
                key={cycle.id}
                onClick={() => setBillingCycle(cycle.id)}
                className={`p-3.5 rounded-md border text-left transition-colors ${
                  billingCycle === cycle.id
                    ? 'border-brand-purple bg-brand-purple/15 text-white'
                    : 'border-dark-outline-variant/50 bg-dark-surface-container text-dark-on-surface-variant'
                }`}
              >
                <p className="text-sm font-semibold">{cycle.label}</p>
                <p className="text-xs font-mono mt-1 text-dark-secondary">{cycle.sub}</p>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleRazorpayPay}
            disabled={paying}
            className="w-full py-3 rounded-md bg-brand-purple hover:bg-brand-violet disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            {paying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Opening Razorpay…
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" /> Pay ₹{displayAmount} with Razorpay
              </>
            )}
          </button>

          <p className="text-[11px] text-dark-outline flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-success" />
            Secured by Razorpay • UPI, Cards, Netbanking & Wallets supported
          </p>
        </div>

        <aside className="p-6 rounded-lg bg-dark-surface-container border border-dark-outline-variant/50 h-fit space-y-4">
          <h3 className="text-base font-semibold text-white">Order Summary</h3>
          <div className="flex justify-between text-sm">
            <span className="text-dark-on-surface-variant">
              {plan.name} Plan ({billingCycle})
            </span>
            <span className="font-mono text-white">₹{displayAmount}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-dark-on-surface-variant">GST (Included)</span>
            <span className="font-mono text-white">₹0</span>
          </div>
          <div className="pt-3 border-t border-dark-outline-variant/50 flex justify-between text-base font-bold">
            <span className="text-white">Total Due</span>
            <span className="font-mono text-dark-secondary">₹{displayAmount}</span>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
