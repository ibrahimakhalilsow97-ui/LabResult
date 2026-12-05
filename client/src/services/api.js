const API_URL = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Erreur de communication avec le serveur.');
  return data;
}

export const api = {
  getPatients: () => request('/api/patients'),
  createPatient: (payload) => request('/api/patients', { method: 'POST', body: JSON.stringify(payload) }),
  getResults: () => request('/api/results'),
  createResult: (payload) => request('/api/results', { method: 'POST', body: JSON.stringify(payload) }),
  deleteResult: (id) => request(`/api/results/${id}`, { method: 'DELETE' })
};
