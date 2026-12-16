const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/+$/, '');
const TOKEN_KEY = 'irms_token';
const USER_KEY = 'irms_user';

let unauthorizedHandler = null;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
};

export const saveSession = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

const request = async (path, { method = 'GET', body, auth = true } = {}) => {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Please try again.');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 401 && auth && unauthorizedHandler) unauthorizedHandler();
    const error = new Error(data?.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return data;
};

export const api = {
  register: (payload) => request('/api/auth/register', { method: 'POST', body: payload, auth: false }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload, auth: false }),
  getInventory: () => request('/api/inventory'),
  createItem: (payload) => request('/api/inventory', { method: 'POST', body: payload }),
  updateItem: (id, payload) => request(`/api/inventory/${id}`, { method: 'PUT', body: payload }),
  deleteItem: (id) => request(`/api/inventory/${id}`, { method: 'DELETE' }),
  createRequest: (payload) => request('/api/requests', { method: 'POST', body: payload }),
  getMyRequests: () => request('/api/requests/my'),
  getAllRequests: () => request('/api/requests'),
  approveRequest: (id, remarks) => request(`/api/requests/${id}/approve`, { method: 'PUT', body: { remarks } }),
  rejectRequest: (id, remarks) => request(`/api/requests/${id}/reject`, { method: 'PUT', body: { remarks } }),
};
