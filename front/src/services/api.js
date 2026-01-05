const API_URL = import.meta.env.PUBLIC_API_URL || 'http://localhost:3003/api';
const API_KEY = import.meta.env.PUBLIC_API_KEY || '';

function getToken() {
  return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
}

export async function fetchJson(path, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');

  if (!API_KEY && typeof window !== 'undefined') {
    console.warn('PUBLIC_API_KEY is missing. Requests might fail if the backend requires it.');
  }
  headers.set('X-API-KEY', API_KEY || '');

  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  try {
    const res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });

    let data = null;
    try {
      data = await res.json();
    } catch (e) {
      // ignore json parse errors
    }

    if (!res.ok) {
      const message = (data && (data.message || data.error || (Array.isArray(data?.errors) && data.errors[0]))) || `Error ${res.status}`;
      throw new Error(message);
    }

    return data;
  } catch (error) {
    console.error(`Fetch error on ${path}:`, error);
    throw error;
  }
}

export const auth = {
  async login({ email, password }) {
    const data = await fetchJson('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    const token = data?.token || data?.access_token || data?.accessToken;
    const user = data?.user || data; // Backend might return user at top level or inside .user
    if (token) localStorage.setItem('token', token);
    if (user && user.email) localStorage.setItem('user', JSON.stringify(user));
    return data;
  },
  async register({ fullName, email, password }) {
    const data = await fetchJson('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ fullName, email, password }),
    });
    const token = data?.token || data?.access_token || data?.accessToken;
    const user = data?.user || data;
    if (token) localStorage.setItem('token', token);
    if (user && user.email) localStorage.setItem('user', JSON.stringify(user));
    return data;
  },
  currentUser() {
    try {
      const raw = localStorage.getItem('user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  isAuthenticated() {
    return !!getToken();
  },
  hasRole(roleName) {
    const user = this.currentUser();
    if (!user) return false;
    const userRole = user.role?.name || user.role;
    return userRole === roleName;
  },
};

export const vacancies = {
  async list() {
    const data = await fetchJson('/vacancies', { method: 'GET' });
    return Array.isArray(data) ? data : data?.data || [];
  },
  async listAdmin() {
    const data = await fetchJson('/vacancies/admin', { method: 'GET' });
    return Array.isArray(data) ? data : data?.data || [];
  },
  async findOne(id) {
    const data = await fetchJson(`/vacancies/${id}`, { method: 'GET' });
    return data;
  },
  async apply(id) {
    const data = await fetchJson('/applications', {
      method: 'POST',
      body: JSON.stringify({ vacancyId: id }),
    });
    return data;
  },
  async create(payload) {
    const data = await fetchJson('/vacancies', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data;
  },
  async remove(id) {
    return await fetchJson(`/vacancies/${id}`, { method: 'DELETE' });
  },
  async updateStatus(id, isActive) {
    return await fetchJson(`/vacancies/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ isActive }),
    });
  },
};

export const applications = {
  async mine() {
    const data = await fetchJson('/applications/me', { method: 'GET' });
    return Array.isArray(data) ? data : data?.data || [];
  },
  async listAll() {
    const data = await fetchJson('/applications', { method: 'GET' });
    return Array.isArray(data) ? data : data?.data || [];
  },
  async updateStatus(id, status) {
    return await fetchJson(`/applications/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
};

export const users = {
  async list() {
    const data = await fetchJson('/users', { method: 'GET' });
    return Array.isArray(data) ? data : data?.data || [];
  },
  async create(payload) {
    return await fetchJson('/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  async remove(id) {
    return await fetchJson(`/users/${id}`, { method: 'DELETE' });
  },
};
