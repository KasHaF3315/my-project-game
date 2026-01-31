// Use VITE_API_URL or proxy (same origin in dev: /api -> backend)
const BASE = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || '';

const TOKEN_PARENT = 'cyberquest_parent_token';
const TOKEN_CHILD = 'cyberquest_child_token';

export function getParentToken() {
  return typeof localStorage !== 'undefined' ? localStorage.getItem(TOKEN_PARENT) : null;
}
export function getChildToken() {
  return typeof localStorage !== 'undefined' ? localStorage.getItem(TOKEN_CHILD) : null;
}
export function setParentToken(t) {
  if (typeof localStorage === 'undefined') return;
  if (t) localStorage.setItem(TOKEN_PARENT, t);
  else localStorage.removeItem(TOKEN_PARENT);
  localStorage.removeItem(TOKEN_CHILD);
}
export function setChildToken(t) {
  if (typeof localStorage === 'undefined') return;
  if (t) localStorage.setItem(TOKEN_CHILD, t);
  else localStorage.removeItem(TOKEN_CHILD);
  localStorage.removeItem(TOKEN_PARENT);
}
export function clearAuth() {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(TOKEN_PARENT);
  localStorage.removeItem(TOKEN_CHILD);
}

async function request(path, opts = {}, token) {
  const url = `${BASE}${path}`;
  const headers = { 'Content-Type': 'application/json', ...opts.headers };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { ...opts, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed: ${res.status}`);
  return data;
}

// Auth
export const api = {
  async parentRegister(body) {
    const d = await request('/api/auth/parent/register', { method: 'POST', body: JSON.stringify(body) });
    setParentToken(d.token);
    return d;
  },
  async parentLogin(body) {
    const d = await request('/api/auth/parent/login', { method: 'POST', body: JSON.stringify(body) });
    setParentToken(d.token);
    return d;
  },
  async childLogin(body) {
    const d = await request('/api/auth/child/login', { method: 'POST', body: JSON.stringify(body) });
    setChildToken(d.token);
    return d;
  },

  // Progress (child token)
  async getProgress() {
    return request('/api/progress', {}, getChildToken());
  },
  async saveProgress(payload) {
    return request('/api/progress', { method: 'PUT', body: JSON.stringify(payload) }, getChildToken());
  },

  // Parent
  async getParentChildren() {
    return request('/api/parent/children', {}, getParentToken());
  },
  async getChildProgress(childId) {
    return request(`/api/parent/child/${childId}/progress`, {}, getParentToken());
  },

  // Child
  async getChildParent() {
    return request('/api/child/parent', {}, getChildToken());
  },
};
