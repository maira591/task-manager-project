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

export const getCategories = () => authFetch(`${BASE_URL}/categories`);

export const createCategory = (catData) => authFetch(`${BASE_URL}/categories`, {
  method: 'POST',
  body: JSON.stringify(catData)
});

export const updateCategory = (id, catData) => authFetch(`${BASE_URL}/categories/${id}`, {
  method: 'PUT',
  body: JSON.stringify(catData)
});

export const deleteCategory = (id) => authFetch(`${BASE_URL}/categories/${id}`, {
  method: 'DELETE'
});
