const API_BASE = '';

export async function apiFetch(url, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    ...options.headers,
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${url}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    const message = data.message || data.error || 'Request failed';
    throw new Error(typeof message === 'string' ? message : JSON.stringify(message));
  }

  return data;
}

export function getImageUrl(path) {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return path;
}

export async function uploadFile(file, role = 'admin', folder = 'general') {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);
  const endpoints = { admin: '/api/admin/upload', owner: '/api/owner/upload', guard: '/api/guard/upload' };
  const endpoint = endpoints[role] || endpoints.admin;
  const result = await apiFetch(`${endpoint}?folder=${folder}`, {
    method: 'POST',
    body: formData,
    headers: {},
  });
  return result.data.path;
}
