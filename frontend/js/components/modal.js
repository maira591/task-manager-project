export function openModal(options = {}) {
  const {
    title = 'Confirmar',
    content = '',
    confirmText = 'Aceptar',
    cancelText = 'Cancelar',
    onConfirm = null,
    onCancel = null,
    showCancel = true
  } = options;

  const existing = document.querySelector('.modal-generic-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'modal-generic-overlay';
  overlay.style.cssText = `
    position: fixed; inset: 0; background: rgba(0,0,0,0.5);
    display: flex; align-items: center; justify-content: center;
    z-index: 300; animation: fadeIn 0.2s ease;
  `;

  const modal = document.createElement('div');
  modal.className = 'modal-generic';
  modal.style.cssText = `
    background: white; border-radius: 12px; width: 420px; max-width: 90vw;
    box-shadow: 0 20px 60px rgba(0,0,0,0.2); overflow: hidden;
  `;

  modal.innerHTML = `
    <div style="padding:20px 24px;border-bottom:1px solid #E5E7EB;">
      <h3 style="margin:0;font-size:18px;font-weight:700;">${title}</h3>
    </div>
    <div style="padding:20px 24px;font-size:14px;color:#4B5563;">
      ${content}
    </div>
    <div style="padding:16px 24px;border-top:1px solid #E5E7EB;display:flex;gap:10px;justify-content:flex-end;">
      ${showCancel ? `<button class="btn btn-cancel" style="padding:8px 18px;border:1px solid #E5E7EB;border-radius:8px;background:white;cursor:pointer;font-weight:600;">${cancelText}</button>` : ''}
      <button class="btn btn-confirm" style="padding:8px 18px;border:none;border-radius:8px;background:#4F46E5;color:white;cursor:pointer;font-weight:600;">${confirmText}</button>
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  const confirmBtn = modal.querySelector('.btn-confirm');
  const cancelBtn = modal.querySelector('.btn-cancel');

  function close() {
    overlay.style.animation = 'fadeOut 0.2s ease';
    setTimeout(() => overlay.remove(), 200);
  }

  confirmBtn.addEventListener('click', () => {
    close();
    if (onConfirm) onConfirm();
  });

  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      close();
      if (onCancel) onCancel();
    });
  }

  document.addEventListener('keydown', function handler(e) {
    if (e.key === 'Escape') {
      close();
      document.removeEventListener('keydown', handler);
    }
  });
}

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
`;
document.head.appendChild(style);

export default { openModal };
