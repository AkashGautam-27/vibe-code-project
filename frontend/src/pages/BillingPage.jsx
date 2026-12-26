import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Check, CreditCard } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { PLANS } from '../utils/mockData';
import { setSelectedPlanForCheckout, showToast } from '../features/appSlice';
import { updateActivePlan } from '../features/authSlice';

export default function BillingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const payments = useSelector((state) => state.app.payments);

  const handleChoosePlan = (planCode) => {
    if (planCode === user?.activePlan) return;
    if (planCode === 'free') {
      dispatch(updateActivePlan('free'));
      dispatch(showToast({ type: 'info', message: 'Downgraded to Free plan (Demo).' }));
      return;
    }
    dispatch(setSelectedPlanForCheckout(planCode));
    navigate('/payment');
  };

  return (
    <AppLayout
      title="Subscription & Billing"
      subtitle="Manage your plan, monthly quotas, and Razorpay payment history."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {PLANS.map((plan) => {
          const isCurrent = user?.activePlan === plan.code;
          return (
            <div
              key={plan.code}
              className={`relative p-6 rounded-lg border flex flex-col ${
                isCurrent
                  ? 'bg-dark-surface-container border-brand-cyan shadow-lg shadow-brand-cyan/10'
                  : plan.highlighted
                  ? 'bg-dark-surface-container border-brand-purple'
                  : 'bg-dark-surface-container-low border-dark-outline-variant/50'
              }`}
            >
              {isCurrent && (
                <span className="absolute -top-3 left-5 px-3 py-0.5 rounded-full bg-brand-cyan text-dark-on-secondary text-xs font-bold">
                  Current Plan
                </span>
              )}
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="text-xs text-dark-on-surface-variant mt-1">{plan.description}</p>
              <div className="my-5 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white font-mono tabular-nums">
                  ₹{plan.priceINR}
                </span>
                <span className="text-xs text-dark-outline">{plan.period}</span>
              </div>
              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-dark-on-surface">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleChoosePlan(plan.code)}
                disabled={isCurrent}
                className={`w-full py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  isCurrent
                    ? 'bg-dark-surface-container-highest text-dark-outline cursor-default'
                    : 'bg-brand-purple hover:bg-brand-violet text-white'
                }`}
              >
                {isCurrent ? 'Active Plan' : plan.code === 'free' ? 'Switch to Free' : `Upgrade to ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Payment History */}
      <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 overflow-hidden">
        <div className="px-5 py-4 border-b border-dark-outline-variant/40 flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-dark-secondary" />
          <h3 className="text-sm font-semibold text-white">Payment History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-dark-surface-container text-xs text-dark-outline uppercase">
              <tr>
                <th className="px-5 py-3">Payment ID</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Plan</th>
                <th className="px-5 py-3">Method</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-outline-variant/30">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-dark-surface-container/60">
                  <td className="px-5 py-3 font-mono text-xs text-dark-on-surface">{p.id}</td>
                  <td className="px-5 py-3 text-xs text-dark-on-surface-variant">{p.date}</td>
                  <td className="px-5 py-3 text-xs font-medium text-white">{p.plan}</td>
                  <td className="px-5 py-3 text-xs text-dark-on-surface-variant">{p.method}</td>
                  <td className="px-5 py-3 text-xs font-mono text-white tabular-nums">{p.amount}</td>
                  <td className="px-5 py-3">
                    <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container text-[11px] font-semibold">
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
