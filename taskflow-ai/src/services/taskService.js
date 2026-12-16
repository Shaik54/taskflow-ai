const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token')}`,
});

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

const mapTask = (t) => ({ ...t, id: t._id });

export const authService = {
  async login(email, password) {
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(res);
  },

  async register(name, email, password) {
    const res = await fetch(`${API}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    return handleResponse(res);
  },
};

export const taskService = {
  async getAll() {
    const res = await fetch(`${API}/tasks`, { headers: authHeaders() });
    const data = await handleResponse(res);
    return data.map(mapTask);
  },

  async create(taskData) {
    const res = await fetch(`${API}/tasks`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(taskData),
    });
    return mapTask(await handleResponse(res));
  },

  async update(id, taskData) {
    const res = await fetch(`${API}/tasks/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(taskData),
    });
    return mapTask(await handleResponse(res));
  },

  async remove(id) {
    const res = await fetch(`${API}/tasks/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    return handleResponse(res);
  },

  async generateAIPlan(title, category = 'General') {
    const res = await fetch(`${API}/ai/breakdown`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ title, category }),
    });
    return handleResponse(res);
  },
};