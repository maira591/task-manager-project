import { getToken } from '../utils/storage.js';

const BASE_URL = 'http://localhost:3000/api';

export async function loginRequest(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Error al iniciar sesión');
  return data.data;
}

export async function registerRequest(name, email, password) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Error al registrarse');
  return data.data;
}

export async function getProfileRequest() {
  const res = await fetch(`${BASE_URL}/auth/profile`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Error al obtener perfil');
  return data.data;
}
