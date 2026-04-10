import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  signup: (data) => api.post('/auth/signup', data),
  signin: (data) => api.post('/auth/signin', data),
  verify: (data) => api.post('/auth/verify', { email: data.email, providedCode: data.code }),
  resendCode: (email) => api.post('/auth/resend-code', { email }),
};

export const productService = {
  search: (prompt) => api.post('/products/search', { prompt }),
};

export default api;
