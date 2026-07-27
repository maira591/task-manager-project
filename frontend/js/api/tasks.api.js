import { getToken } from '../utils/storage.js';

const BASE_URL = 'http://localhost:3000/api';

async function authFetch(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
      ...options.headers
    }
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Error en la solicitud');
  return data.data;
}

export const getTasks = () => authFetch(`${BASE_URL}/tasks`);

export const getTaskById = (id) => authFetch(`${BASE_URL}/tasks/${id}`);

export const createTask = (taskData) => authFetch(`${BASE_URL}/tasks`, {
  method: 'POST',
  body: JSON.stringify(taskData)
});

export const updateTask = (id, taskData) => authFetch(`${BASE_URL}/tasks/${id}`, {
  method: 'PUT',
  body: JSON.stringify(taskData)
});

export const getReminders = () => authFetch(`${BASE_URL}/tasks/reminders`);

export const deleteTask = (id) => authFetch(`${BASE_URL}/tasks/${id}`, {
  method: 'DELETE'
});
