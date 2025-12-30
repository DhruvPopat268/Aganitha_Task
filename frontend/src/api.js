import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const createPaste = async (content, ttlSeconds, maxViews) => {
  const payload = { content };
  if (ttlSeconds) payload.ttl_seconds = ttlSeconds;
  if (maxViews) payload.max_views = maxViews;
  
  const response = await api.post('/api/pastes', payload);
  return response.data;
};

export const fetchPaste = async (id) => {
  const response = await api.get(`/api/pastes/${id}`);
  return response.data;
};