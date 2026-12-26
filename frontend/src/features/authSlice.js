import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_USER } from '../utils/mockData';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: INITIAL_USER,
    isAuthenticated: true,
    loading: false,
    error: null,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload || INITIAL_USER;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
    updateProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    updateActivePlan: (state, action) => {
      if (state.user) {
        state.user.activePlan = action.payload;
      }
    },
  },
});

export const { loginSuccess, logout, updateProfile, updateActivePlan } = authSlice.actions;
export default authSlice.reducer;
