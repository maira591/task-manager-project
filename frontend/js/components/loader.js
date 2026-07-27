let loaderCount = 0;

export function showLoader(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const overlay = document.createElement('div');
  overlay.className = 'loader-overlay';
  overlay.id = `loader-${containerId}`;
  overlay.innerHTML = `
    <div class="loader-spinner"></div>
    <p style="margin-top:10px;font-size:13px;color:#6B7280;">Cargando...</p>
  `;
  overlay.style.cssText = `
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 40px; width: 100%;
  `;
  container.innerHTML = '';
  container.appendChild(overlay);
  loaderCount++;
}

export function hideLoader(containerId) {
  const loader = document.getElementById(`loader-${containerId}`);
  if (loader) {
    loader.remove();
    loaderCount = Math.max(0, loaderCount - 1);
  }
}

const style = document.createElement('style');
style.textContent = `
  .loader-spinner {
    width: 36px; height: 36px;
    border: 3px solid #E5E7EB;
    border-top-color: #4F46E5;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

export default { showLoader, hideLoader };
