import { registerRequest } from '../api/auth.api.js';
import { saveToken, saveUser } from '../utils/storage.js';
import { showToast } from '../components/toast.js';
import { app } from '../app.js';

export function initRegisterView() {
  const registerForm = document.getElementById('registerForm');
  if (!registerForm) return;

  registerForm.addEventListener('submit', handleRegister);
}

async function handleRegister(e) {
  e.preventDefault();

  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;
  const errorDiv = document.getElementById('registerError');
  const submitBtn = document.getElementById('registerButton');

  if (!name || !email || !password) {
    errorDiv.textContent = 'Todos los campos son obligatorios.';
    errorDiv.style.display = 'block';
    return;
  }

  if (password !== confirmPassword) {
    errorDiv.textContent = 'Las contraseñas no coinciden.';
    errorDiv.style.display = 'block';
    return;
  }

  if (password.length < 4) {
    errorDiv.textContent = 'La contraseña debe tener al menos 4 caracteres.';
    errorDiv.style.display = 'block';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Registrando...';

  try {
    const result = await registerRequest(name, email, password);
    saveToken(result.token);
    saveUser(result.user);

    errorDiv.style.display = 'none';
    app.authenticate(result.user);
    showToast(`Cuenta creada. Bienvenido, ${result.user.name}`, 'success');
  } catch (err) {
    errorDiv.textContent = err.message;
    errorDiv.style.display = 'block';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Crear Cuenta';
  }
}
