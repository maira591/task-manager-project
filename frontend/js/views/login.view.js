import { loginRequest } from '../api/auth.api.js';
import { saveToken, saveUser } from '../utils/storage.js';
import { showToast } from '../components/toast.js';
import { app } from '../app.js';

export function initLoginView() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  loginForm.addEventListener('submit', handleLogin);
}

async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errorDiv = document.getElementById('loginError');
  const submitBtn = document.getElementById('loginButton');

  if (!email || !password) {
    errorDiv.textContent = 'Por favor ingresa tu correo y contraseña.';
    errorDiv.style.display = 'block';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Ingresando...';

  try {
    const result = await loginRequest(email, password);
    saveToken(result.token);
    saveUser(result.user);

    errorDiv.style.display = 'none';
    app.authenticate(result.user);
    showToast(`Bienvenido, ${result.user.name}`, 'success');
  } catch (err) {
    errorDiv.textContent = err.message;
    errorDiv.style.display = 'block';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Iniciar Sesión';
  }
}
