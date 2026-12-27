import axiosClient from './axiosClient';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const authAPI = {
  signup: (payload) => axiosClient.post('/auth/signup', payload),
  login: (payload) => axiosClient.post('/auth/login', payload),
  logout: () => axiosClient.post('/auth/logout'),
  getMe: () => axiosClient.get('/auth/me'),
  googleAuthUrl: `${API_BASE}/auth/google`,
};

export const userAPI = {
  getProfile: () => axiosClient.get('/users/profile'),
  updateProfile: (payload) => axiosClient.put('/users/profile', payload),
  updateAvatar: (formData) =>
    axiosClient.put('/users/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  changePassword: (payload) => axiosClient.put('/users/password', payload),
  getSettings: () => axiosClient.get('/users/settings'),
  updateSettings: (payload) => axiosClient.put('/users/settings', payload),
  deleteAccount: () => axiosClient.delete('/users/account', { data: { confirm: 'DELETE' } }),
};

export const imageAPI = {
  removeBackground: (formData) =>
    axiosClient.post('/images/remove-background', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  resize: (formData) =>
    axiosClient.post('/images/resize', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  compress: (formData) =>
    axiosClient.post('/images/compress', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  applyFilters: (formData) =>
    axiosClient.post('/images/filters', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  convertFormat: (formData) =>
    axiosClient.post('/images/convert', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  listImages: (params) => axiosClient.get('/images', { params }),
  getStats: () => axiosClient.get('/images/stats'),
  getById: (id) => axiosClient.get(`/images/${id}`),
  deleteById: (id) => axiosClient.delete(`/images/${id}`),
  bulkDelete: (imageIds) => axiosClient.post('/images/bulk-delete', { imageIds }),
};

export const dashboardAPI = {
  getOverview: () => axiosClient.get('/dashboard/overview'),
  getActivity: (params) => axiosClient.get('/dashboard/activity', { params }),
  getUsage: () => axiosClient.get('/dashboard/usage'),
};

export const subscriptionAPI = {
  getPlans: () => axiosClient.get('/subscriptions/plans'),
  getCurrent: () => axiosClient.get('/subscriptions/current'),
  getUsage: () => axiosClient.get('/subscriptions/usage'),
  upgrade: (payload) => axiosClient.post('/subscriptions/upgrade', payload),
  downgrade: (payload) => axiosClient.post('/subscriptions/downgrade', payload),
  cancel: () => axiosClient.post('/subscriptions/cancel'),
};

export const paymentAPI = {
  createOrder: (payload) => axiosClient.post('/payments/create-order', payload),
  verifyPayment: (payload) => axiosClient.post('/payments/verify', payload),
  getHistory: (params) => axiosClient.get('/payments/history', { params }),
  getById: (id) => axiosClient.get(`/payments/${id}`),
};

export const billingAPI = {
  getHistory: (params) => axiosClient.get('/billing/history', { params }),
  getById: (id) => axiosClient.get(`/billing/${id}`),
  downloadInvoice: (id) =>
    axiosClient.get(`/billing/${id}/invoice`, { responseType: 'blob' }),
};
