import axios from 'axios';

const API_BASE_URL = '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (data: any) =>
    api.post('/auth/register', data),
  logout: () =>
    api.post('/auth/logout'),
  getCurrentUser: () =>
    api.get('/auth/me'),
};

// User APIs
export const userAPI = {
  getProfile: (userId: string) =>
    api.get(`/users/${userId}`),
  updateProfile: (userId: string, data: any) =>
    api.put(`/users/${userId}`, data),
  searchUsers: (query: string, location?: any) =>
    api.get('/users/search', { params: { query, ...location } }),
  getNearbyUsers: (lat: number, lng: number, radius: number) =>
    api.get('/users/nearby', { params: { lat, lng, radius } }),
};

// Skill APIs
export const skillAPI = {
  getAllCategories: () =>
    api.get('/skills/categories'),
  getUserSkills: (userId: string) =>
    api.get(`/users/${userId}/skills`),
  addSkillOffered: (userId: string, skill: any) =>
    api.post(`/users/${userId}/skills/offered`, skill),
  addSkillWanted: (userId: string, skill: any) =>
    api.post(`/users/${userId}/skills/wanted`, skill),
  removeSkill: (userId: string, skillId: string, type: 'offered' | 'wanted') =>
    api.delete(`/users/${userId}/skills/${type}/${skillId}`),
};

// Trade APIs
export const tradeAPI = {
  getTrades: (status?: string) =>
    api.get('/trades', { params: { status } }),
  getTrade: (tradeId: string) =>
    api.get(`/trades/${tradeId}`),
  proposeTrade: (proposal: any) =>
    api.post('/trades/propose', proposal),
  confirmTrade: (tradeId: string) =>
    api.post(`/trades/${tradeId}/confirm`),
  startTrade: (tradeId: string) =>
    api.post(`/trades/${tradeId}/start`),
  completeTrade: (tradeId: string, data: any) =>
    api.post(`/trades/${tradeId}/complete`, data),
  cancelTrade: (tradeId: string) =>
    api.post(`/trades/${tradeId}/cancel`),
  disputeTrade: (tradeId: string, reason: string, description: string) =>
    api.post(`/trades/${tradeId}/dispute`, { reason, description }),
};

// Match APIs
export const matchAPI = {
  findMatches: (userId: string) =>
    api.get(`/matches/${userId}`),
  findChainTrades: (userId: string, maxDepth?: number) =>
    api.get(`/matches/${userId}/chains`, { params: { maxDepth } }),
};

// Trade Circle APIs
export const circleAPI = {
  getCircles: () =>
    api.get('/circles'),
  getCircle: (circleId: string) =>
    api.get(`/circles/${circleId}`),
  createCircle: (data: any) =>
    api.post('/circles', data),
  joinCircle: (circleId: string) =>
    api.post(`/circles/${circleId}/join`),
  leaveCircle: (circleId: string) =>
    api.post(`/circles/${circleId}/leave`),
  inviteToCircle: (circleId: string, userIds: string[]) =>
    api.post(`/circles/${circleId}/invite`, { userIds }),
};

// Dispute APIs
export const disputeAPI = {
  getDisputes: (status?: string) =>
    api.get('/disputes', { params: { status } }),
  getDispute: (disputeId: string) =>
    api.get(`/disputes/${disputeId}`),
  resolveDispute: (disputeId: string, resolution: string) =>
    api.post(`/disputes/${disputeId}/resolve`, { resolution }),
};

// Root Points APIs
export const rootPointsAPI = {
  getBalance: (userId: string) =>
    api.get(`/users/${userId}/root-points`),
  getHistory: (userId: string) =>
    api.get(`/users/${userId}/root-points/history`),
};
