import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Check, CreditCard, Download, Sparkles, HardDrive, SlidersHorizontal } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { Badge, Button, Card, ConfirmDialog, ProgressBar } from '../components/ui';
import { PLANS } from '../utils/mockData';
import { setSelectedPlanForCheckout, showToast } from '../features/appSlice';
import { updateActivePlan } from '../features/authSlice';

export default function BillingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const { payments, usage } = useSelector((state) => state.app);

  const [billingCycle, setBillingCycle] = useState('monthly');
  const [cancelOpen, setCancelOpen] = useState(false);

  const activePlan = PLANS.find((p) => p.code === user?.activePlan) || PLANS[0];

  const handleChoosePlan = (planCode) => {
    if (planCode === user?.activePlan) return;
    if (planCode === 'free') {
      setCancelOpen(true);
      return;
    }
    dispatch(setSelectedPlanForCheckout(planCode));
    navigate('/payment');
  };

  const handleConfirmCancel = () => {
    dispatch(updateActivePlan('free'));
    setCancelOpen(false);
    dispatch(showToast({ type: 'info', message: 'Subscription downgraded to Free plan (mock).' }));
  };

  const getDisplayPrice = (priceINR) => {
    if (priceINR === 0) return '₹0';
    if (billingCycle === 'yearly') return `₹${Math.round(priceINR * 0.8)}`;
    return `₹${priceINR}`;
  };

  return (
    <AppLayout
      title="Subscription & Billing"
      subtitle="Manage your plan, monthly usage limits, and billing history."
    >
      {/* Current Subscription Summary */}
      <Card className="mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-white">{activePlan.name} Plan</h2>
            <Badge variant="success">Active</Badge>
          </div>
          <p className="text-xs text-dark-on-surface-variant">
            Billing cycle: <span className="capitalize text-white">{billingCycle}</span> • Started: <span className="text-white">Dec 01, 2026</span> • Renews: <span className="text-white">Jan 01, 2027</span>
          </p>
        </div>
        {activePlan.code !== 'free' && (
          <Button variant="danger" size="sm" onClick={() => setCancelOpen(true)}>
            Cancel Subscription
          </Button>
        )}
      </Card>

      {/* Usage Management */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="space-y-2">
          <div className="flex items-center justify-between text-xs text-dark-on-surface-variant">
            <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-dark-secondary" /> AI BG Removals</span>
            <span className="font-mono text-white tabular-nums">{usage.bgRemovalUsed} / {usage.bgRemovalLimit}</span>
          </div>
          <ProgressBar value={usage.bgRemovalUsed} max={usage.bgRemovalLimit} />
          <p className="text-[11px] text-dark-outline">{Math.max(0, usage.bgRemovalLimit - usage.bgRemovalUsed)} remaining this month</p>
        </Card>

        <Card className="space-y-2">
          <div className="flex items-center justify-between text-xs text-dark-on-surface-variant">
            <span className="flex items-center gap-1.5"><SlidersHorizontal className="w-3.5 h-3.5 text-dark-primary" /> General Edits</span>
            <span className="font-mono text-white tabular-nums">{usage.generalEditUsed} / {usage.generalEditLimit}</span>
          </div>
          <ProgressBar value={usage.generalEditUsed} max={usage.generalEditLimit} color="from-brand-blue to-brand-violet" />
          <p className="text-[11px] text-dark-outline">{Math.max(0, usage.generalEditLimit - usage.generalEditUsed)} remaining this month</p>
        </Card>

        <Card className="space-y-2">
          <div className="flex items-center justify-between text-xs text-dark-on-surface-variant">
            <span className="flex items-center gap-1.5"><HardDrive className="w-3.5 h-3.5 text-warning" /> Cloud Storage</span>
            <span className="font-mono text-white tabular-nums">{usage.storageUsedMB} / {usage.storageLimitMB} MB</span>
          </div>
          <ProgressBar value={usage.storageUsedMB} max={usage.storageLimitMB} color="from-warning to-brand-purple" />
          <p className="text-[11px] text-dark-outline">{Math.max(0, usage.storageLimitMB - usage.storageUsedMB)} MB available</p>
        </Card>
      </div>

      {/* Billing Cycle Toggle */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h3 className="text-base font-semibold text-white">Available Plans</h3>
        <div className="inline-flex p-1 rounded-md bg-dark-surface-container border border-dark-outline-variant/50">
          {['monthly', 'yearly'].map((cycle) => (
            <button
              key={cycle}
              onClick={() => setBillingCycle(cycle)}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold capitalize transition-colors ${
                billingCycle === cycle
                  ? 'bg-brand-purple text-white'
                  : 'text-dark-on-surface-variant hover:text-white'
              }`}
            >
              {cycle === 'yearly' ? 'Yearly (Save 20%)' : 'Monthly'}
            </button>
          ))}
        </div>
      </div>

      {/* Plan Cards */}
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
                  {getDisplayPrice(plan.priceINR)}
                </span>
                <span className="text-xs text-dark-outline">/month</span>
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
                {isCurrent ? 'Active Plan' : plan.code === 'free' ? 'Downgrade to Free' : `Upgrade to ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Billing History */}
      <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 overflow-hidden">
        <div className="px-5 py-4 border-b border-dark-outline-variant/40 flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-dark-secondary" />
          <h3 className="text-sm font-semibold text-white">Billing History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-dark-surface-container text-xs text-dark-outline uppercase">
              <tr>
                <th className="px-5 py-3">Invoice ID</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Plan</th>
                <th className="px-5 py-3">Method</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Invoice</th>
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
                    <Badge variant="success">{p.status}</Badge>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => {
                        const invoiceText = [
                          'PIXELCRAFT AI - PAYMENT INVOICE',
                          '================================',
                          `Invoice ID: ${p.id}`,
                          `Date: ${p.date}`,
                          `Plan: ${p.plan}`,
                          `Amount: ${p.amount}`,
                          `Payment Method: ${p.method}`,
                          `Status: ${p.status}`,
                          `Customer: ${user?.name || ''} (${user?.email || ''})`,
                          '================================',
                          'Thank you for using PixelCraft AI!',
                        ].join('\n');
                        const blob = new Blob([invoiceText], { type: 'text/plain;charset=utf-8' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `PixelCraft-Invoice-${p.id}.txt`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                        dispatch(showToast({ type: 'success', message: `Invoice ${p.id} downloaded.` }));
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-dark-secondary hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cancel Subscription Confirmation */}
      <ConfirmDialog
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        onConfirm={handleConfirmCancel}
        title="Cancel Subscription?"
        message="Are you sure you want to downgrade to the Free plan? You will lose Pro/Premium monthly limits in this mock preview."
        confirmLabel="Confirm Downgrade"
      />
    </AppLayout>
  );
}
