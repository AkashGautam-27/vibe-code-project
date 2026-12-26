import axiosClient from './axiosClient';

// Organized API layer for future Node/Express + MongoDB backend integration.
export const authAPI = {
  googleLogin: (credential) => axiosClient.post('/auth/google', { credential }),
  logout: () => axiosClient.post('/auth/logout'),
  getMe: () => axiosClient.get('/auth/me'),
  updateProfile: (payload) => axiosClient.patch('/users/profile', payload),
};

export const imageAPI = {
  removeBackground: (formData) =>
    axiosClient.post('/images/bg-remove', formData, {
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
  applyFilter: (formData) =>
    axiosClient.post('/images/filter', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  convertFormat: (formData) =>
    axiosClient.post('/images/convert', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  listHistory: (params) => axiosClient.get('/images', { params }),
  deleteImage: (id) => axiosClient.delete(`/images/${id}`),
};

export const billingAPI = {
  getPlans: () => axiosClient.get('/subscriptions/plans'),
  getMySubscription: () => axiosClient.get('/subscriptions/me'),
  downgrade: (planCode) => axiosClient.post('/subscriptions/downgrade', { planCode }),
  createOrder: (planCode) => axiosClient.post('/payments/create-order', { planCode }),
  verifyPayment: (payload) => axiosClient.post('/payments/verify', payload),
  getPaymentHistory: () => axiosClient.get('/payments/history'),
};
