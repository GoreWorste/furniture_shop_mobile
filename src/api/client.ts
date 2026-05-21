import axios from 'axios';
import * as storage from '@/src/utils/storage';
import { API_BASE_URL } from '@/src/constants/config';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

api.interceptors.request.use(async (config) => {
  const token = await storage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;

export const authApi = {
  login: (login: string, password: string) =>
    api.post('/auth/login', { login, password }),
  register: (data: Record<string, unknown>) => api.post('/auth/register', data),
};

export const ordersApi = {
  list: (params?: Record<string, unknown>) => api.get('/orders', { params }),
  one: (id: number) => api.get(`/orders/${id}`),
  statuses: () => api.get('/orders/statuses'),
  categories: () => api.get('/orders/categories'),
  create: (data: Record<string, unknown>) => api.post('/orders', data),
  update: (id: number, data: Record<string, unknown>) => api.patch(`/orders/${id}`, data),
  cancel: (id: number) => api.patch(`/orders/${id}/cancel`),
  assign: (id: number, masterId: number) => api.patch(`/orders/${id}/assign`, { masterId }),
  accept: (id: number) => api.patch(`/orders/${id}/accept`),
  release: (id: number) => api.patch(`/orders/${id}/release`),
  setStatus: (id: number, statusId: number) => api.patch(`/orders/${id}/status`, { statusId }),
  addMaterial: (id: number, materialId: number, quantity: number) =>
    api.post(`/orders/${id}/materials`, { materialId, quantity }),
  pay: (id: number) => api.post(`/payments/orders/${id}/pay`),
  review: (id: number, rating: number, comment: string) =>
    api.post(`/orders/${id}/review`, { rating, comment }),
};

export const materialsApi = {
  list: () => api.get('/materials'),
  lowStock: () => api.get('/materials/low-stock'),
  create: (data: Record<string, unknown>) => api.post('/materials', data),
  update: (id: number, data: Record<string, unknown>) => api.patch(`/materials/${id}`, data),
  delete: (id: number) => api.delete(`/materials/${id}`),
  addStock: (id: number, quantity: number) => api.post(`/materials/${id}/add-stock`, { quantity }),
};

export const usersApi = {
  clients: () => api.get('/users/clients'),
  masters: () => api.get('/users/masters'),
  update: (id: number, data: Record<string, unknown>) => api.patch(`/users/${id}`, data),
  changePassword: (id: number, oldPassword: string, newPassword: string) =>
    api.post(`/users/${id}/change-password`, { oldPassword, newPassword }),
  lock: (id: number) => api.patch(`/users/${id}/lock`),
  unlock: (id: number) => api.patch(`/users/${id}/unlock`),
};

export const catalogApi = {
  categories: () => api.get('/catalog/categories'),
};

export const reportsApi = {
  dashboard: () => api.get('/reports/dashboard-stats'),
};
