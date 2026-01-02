import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api/v1',
  withCredentials: true
});

export async function register(email, password) {
  const res = await api.post('/auth/register', { email, password });
  return res.data;
}

export async function login(email, password) {
  const res = await api.post('/auth/login', { email, password });
  return res.data;
}

export async function logout() {
  const res = await api.post('/auth/logout');
  return res.data;
}

export async function listTasks() {
  const res = await api.get('/tasks');
  return res.data.tasks;
}

export async function createTask(task) {
  const res = await api.post('/tasks', task);
  return res.data.task;
}

export async function updateTask(id, patch) {
  const res = await api.put(`/tasks/${id}`, patch);
  return res.data;
}

export async function deleteTask(id) {
  const res = await api.delete(`/tasks/${id}`);
  return res.data;
}
