// Centralized subscription plan definitions matching PIXELCRAFT_AI_PRD.md
const PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    monthlyPriceINR: 0,
    yearlyPriceINR: 0,
    bgRemovalLimit: 5,
    generalEditLimit: 25,
    maxFileSizeMB: 5,
    storageLimitMB: 50,
    features: [
      '5 AI background removals / month',
      '25 resize, compress, filter & convert edits',
      'Up to 5 MB upload size',
      '50 MB cloud history storage',
      'Watermark-free downloads',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    monthlyPriceINR: 299,
    yearlyPriceINR: Math.round(299 * 12 * 0.8),
    bgRemovalLimit: 50,
    generalEditLimit: 250,
    maxFileSizeMB: 15,
    storageLimitMB: 1024,
    features: [
      '50 AI background removals / month',
      '250 resize, compress, filter & convert edits',
      'Up to 15 MB upload size',
      '1 GB cloud history storage',
      'All social media presets & AVIF/WEBP export',
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    monthlyPriceINR: 799,
    yearlyPriceINR: Math.round(799 * 12 * 0.8),
    bgRemovalLimit: 200,
    generalEditLimit: 1000,
    maxFileSizeMB: 25,
    storageLimitMB: 5120,
    features: [
      '200 AI background removals / month',
      '1,000 resize, compress, filter & convert edits',
      'Up to 25 MB upload size',
      '5 GB cloud history storage',
      'Priority AI processing queue',
    ],
  },
};

const PLAN_ORDER = ['free', 'pro', 'premium'];

function getPlanConfig(planCode) {
  return PLANS[planCode] || PLANS.free;
}

module.exports = { PLANS, PLAN_ORDER, getPlanConfig };
