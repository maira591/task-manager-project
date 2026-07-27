export function parseLocalDate(value) {
  if (!value) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [y, m, d] = value.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  return new Date(value);
}

export function formatDate(isoString) {
  if (!isoString) return 'Sin fecha';
  const date = parseLocalDate(isoString);
  return date.toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function formatDateTime(isoString) {
  if (!isoString) return 'Sin fecha';
  const date = parseLocalDate(isoString);
  return date.toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function isExpired(isoString) {
  if (!isoString) return false;
  const date = parseLocalDate(isoString);
  if (!date) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

export function isDueSoon(isoString) {
  if (!isoString) return false;
  if (isExpired(isoString)) return false;
  const due = parseLocalDate(isoString);
  if (!due) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  return +due === +today;
}

export function getRelativeDate(isoString) {
  if (!isoString) return '';
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const due = parseLocalDate(isoString);
  if (!due) return '';
  due.setHours(0, 0, 0, 0);
  const diffMs = due - now;
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffMs < 0) return 'Vencida';
  if (diffDays === 0) return 'Hoy';
  if (diffDays === 1) return 'Mañana';
  return `En ${diffDays} días`;
}
