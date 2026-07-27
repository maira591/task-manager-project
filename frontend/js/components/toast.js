export function showToast(message, type = 'success', duration = 3000) {
  const existing = document.querySelector('.toast-container');
  if (existing) existing.remove();

  const container = document.createElement('div');
  container.className = 'toast-container';
  container.style.cssText = `
    position: fixed; top: 20px; right: 20px; z-index: 9999;
    padding: 14px 20px; border-radius: 8px; font-weight: 600;
    font-size: 14px; box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    animation: slideIn 0.3s ease;
    max-width: 400px;
    ${type === 'success'
      ? 'background: #D1FAE5; color: #065F46; border-left: 4px solid #10B981;'
      : type === 'error'
      ? 'background: #FEE2E2; color: #991B1B; border-left: 4px solid #EF4444;'
      : 'background: #EEF2FF; color: #3730A3; border-left: 4px solid #4F46E5;'
    }
  `;
  container.textContent = message;
  document.body.appendChild(container);

  setTimeout(() => {
    container.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => container.remove(), 300);
  }, duration);
}

const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

export default { showToast };
