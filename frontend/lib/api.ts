import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to requests
apiClient.interceptors.request.use((config) => {
  const token = Cookies.get('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth data and redirect to login
      Cookies.remove('accessToken');
      Cookies.remove('user');
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

export const authAPI = {
  register: (data: { email: string; name: string; password: string; hometown?: string }) =>
    apiClient.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    apiClient.post('/auth/login', data),
  getCurrentUser: () =>
    apiClient.get('/auth/me'),
};

export const usersAPI = {
  getProfile: (id: string) =>
    apiClient.get(`/users/profile/${id}`),
  updateProfile: (data: any) =>
    apiClient.put('/users/profile', data),
  followUser: (userId: string) =>
    apiClient.post(`/users/follow/${userId}`),
  unfollowUser: (userId: string) =>
    apiClient.post(`/users/unfollow/${userId}`),
};

export const postsAPI = {
  getAll: () =>
    apiClient.get('/posts'),
  getById: (id: string) =>
    apiClient.get(`/posts/${id}`),
  create: (data: { content: string; image?: string }) =>
    apiClient.post('/posts', data),
  like: (postId: string) =>
    apiClient.post(`/posts/${postId}/like`),
  unlike: (postId: string) =>
    apiClient.post(`/posts/${postId}/unlike`),
  delete: (id: string) =>
    apiClient.delete(`/posts/${id}`),
};
