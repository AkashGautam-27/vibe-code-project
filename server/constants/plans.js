export const PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    monthlyPriceINR: 0,
    yearlyPriceINR: 0,
    bgRemovalLimit: 20,
    generalEditLimit: 25,
    maxFileSizeMB: 5,
    storageLimitMB: 50,
    features: [
      '20 AI credits / month',
      '25 resize, compress, filter & convert edits',
      'Up to 5 MB upload size',
      '50 MB cloud history storage',
      'Watermark-free downloads',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    monthlyPriceINR: 99,
    yearlyPriceINR: Math.round(99 * 12 * 0.8),
    bgRemovalLimit: 50,
    generalEditLimit: 250,
    maxFileSizeMB: 15,
    storageLimitMB: 1024,
    features: [
      '50 AI credits / month',
      '250 resize, compress, filter & convert edits',
      'Up to 15 MB upload size',
      '1 GB cloud history storage',
      'All social media presets & AVIF/WEBP export',
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    monthlyPriceINR: 199,
    yearlyPriceINR: Math.round(199 * 12 * 0.8),
    bgRemovalLimit: 100,
    generalEditLimit: 1000,
    maxFileSizeMB: 25,
    storageLimitMB: 5120,
    features: [
      '100 AI credits / month',
      '1,000 resize, compress, filter & convert edits',
      'Up to 25 MB upload size',
      '5 GB cloud history storage',
      'Priority AI processing queue',
    ],
  },
};

export const PLAN_ORDER = ['free', 'pro', 'premium'];

export function getPlanConfig(planCode) {
  return PLANS[planCode] || PLANS.free;
}
