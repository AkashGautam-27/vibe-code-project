import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_IMAGES, PAYMENT_HISTORY } from '../utils/mockData';

const appSlice = createSlice({
  name: 'app',
  initialState: {
    images: INITIAL_IMAGES,
    usage: {
      bgRemovalUsed: 18,
      bgRemovalLimit: 50,
      generalEditUsed: 74,
      generalEditLimit: 250,
      storageUsedMB: 218,
      storageLimitMB: 1024,
    },
    payments: PAYMENT_HISTORY,
    selectedPlanForCheckout: 'pro',
    theme: 'dark',
    toast: null,
  },
  reducers: {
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
        state.usage.bgRemovalLimit = 5;
        state.usage.generalEditLimit = 25;
        state.usage.storageLimitMB = 50;
      } else if (action.payload.planCode === 'pro') {
        state.usage.bgRemovalLimit = 50;
        state.usage.generalEditLimit = 250;
        state.usage.storageLimitMB = 1024;
      } else if (action.payload.planCode === 'premium') {
        state.usage.bgRemovalLimit = 200;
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
  addProcessedImage,
  deleteImage,
  setSelectedPlanForCheckout,
  recordPayment,
  toggleTheme,
  showToast,
  clearToast,
} = appSlice.actions;
export default appSlice.reducer;
