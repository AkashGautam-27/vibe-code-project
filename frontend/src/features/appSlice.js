import { createSlice } from '@reduxjs/toolkit';

const appSlice = createSlice({
  name: 'app',
  initialState: {
    images: [],
    usage: {
      bgRemovalUsed: 0,
      bgRemovalLimit: 20,
      generalEditUsed: 0,
      generalEditLimit: 25,
      storageUsedMB: 0,
      storageLimitMB: 50,
    },
    payments: [],
    selectedPlanForCheckout: 'pro',
    theme: 'dark',
    toast: null,
  },
  reducers: {
    setImages: (state, action) => {
      state.images = action.payload;
    },
    setUsage: (state, action) => {
      state.usage = { ...state.usage, ...action.payload };
    },
    setPayments: (state, action) => {
      state.payments = action.payload;
    },
    addProcessedImage: (state, action) => {
      state.images.unshift(action.payload);
      if (action.payload.operation === 'bg-removal') {
        state.usage.bgRemovalUsed += 1;
      } else {
        state.usage.generalEditUsed += 1;
      }
    },
    deleteImage: (state, action) => {
      state.images = state.images.filter((img) => img.id !== action.payload);
    },
    setSelectedPlanForCheckout: (state, action) => {
      state.selectedPlanForCheckout = action.payload;
    },
    recordPayment: (state, action) => {
      state.payments.unshift(action.payload);
      if (action.payload.planCode === 'free') {
        state.usage.bgRemovalLimit = 20;
        state.usage.generalEditLimit = 25;
        state.usage.storageLimitMB = 50;
      } else if (action.payload.planCode === 'pro') {
        state.usage.bgRemovalLimit = 50;
        state.usage.generalEditLimit = 250;
        state.usage.storageLimitMB = 1024;
      } else if (action.payload.planCode === 'premium') {
        state.usage.bgRemovalLimit = 100;
        state.usage.generalEditLimit = 1000;
        state.usage.storageLimitMB = 5120;
      }
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
    showToast: (state, action) => {
      state.toast = action.payload;
    },
    clearToast: (state) => {
      state.toast = null;
    },
  },
});

export const {
  setImages,
  setUsage,
  setPayments,
  addProcessedImage,
  deleteImage,
  setSelectedPlanForCheckout,
  recordPayment,
  toggleTheme,
  showToast,
  clearToast,
} = appSlice.actions;
export default appSlice.reducer;
