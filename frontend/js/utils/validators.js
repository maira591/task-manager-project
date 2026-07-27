export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePassword(password) {
  return password && password.length >= 4;
}

export function validateRequired(value, fieldName) {
  if (!value || !value.trim()) {
    return `${fieldName} es obligatorio`;
  }
  return null;
}

export function validateTaskTitle(title) {
  return validateRequired(title, 'El título');
}

export function validateCategoryName(name) {
  return validateRequired(name, 'El nombre de la categoría');
}

export function validateHexColor(color) {
  if (!color) return null;
  const re = /^#[0-9A-Fa-f]{6}$/;
  if (!re.test(color)) return 'El color debe ser un HEX válido (ej: #4A90D9)';
  return null;
}

export function getFieldErrors(data, rules) {
  const errors = {};
  for (const [field, validators] of Object.entries(rules)) {
    for (const fn of validators) {
      const error = fn(data[field]);
      if (error) {
        errors[field] = error;
        break;
      }
    }
  }
  return errors;
}
