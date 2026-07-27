export class Router {
  constructor() {
    this.routes = {};
    this.currentView = null;
    this.listeners = [];
  }

  on(navId, callback) {
    this.routes[navId] = callback;
  }

  async navigate(navId) {
    const callback = this.routes[navId];
    if (!callback) return;

    this.currentView = navId;

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    const section = document.getElementById(`section${navId.charAt(0).toUpperCase()}${navId.slice(1)}`);
    if (section) section.classList.add('active');

    const navLink = document.querySelector(`[data-section="${navId}"]`);
    if (navLink) navLink.classList.add('active');

    const titles = { dashboard: 'Dashboard', tasks: 'Mis Tareas', categories: 'Categorías' };
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle) pageTitle.textContent = titles[navId] || 'TaskManager';

    await callback();
    this.listeners.forEach(fn => fn(navId));
  }

  onChange(fn) {
    this.listeners.push(fn);
  }
}

export default Router;
