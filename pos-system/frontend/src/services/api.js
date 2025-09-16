import axios from 'axios';

export const api = axios.create({ baseURL: 'http://localhost:4000/api', timeout: 10000 });

api.interceptors.request.use((config) => {
  // attach token from localStorage if present
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});


