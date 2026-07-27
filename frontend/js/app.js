import { getToken, getUser, clearAuth } from './utils/storage.js';
import { showToast } from './components/toast.js';
import { initLoginView } from './views/login.view.js';
import { initRegisterView } from './views/register.view.js';
import { loadDashboardView } from './views/dashboard.view.js';
import { loadTasksView, initTasksView, initCreateModal, initEditModal } from './views/tasks.view.js';
import { loadCategoriesView, initCategoryForm, initCategoryEditModal } from './views/categories.view.js';
import { getReminders } from './api/tasks.api.js';
import { formatDate } from './utils/dateFormatter.js';
import { Router } from './router.js';

class App {
  constructor() {
    this.router = new Router();
    this.user = null;
  }

  init() {
    this.setupGlobalListeners();
    this.registerRoutes();
    this.initViews();

    const token = getToken();
    const user = getUser();

    if (token && user) {
      this.authenticate(user);
    } else {
      this.showLogin();
    }
  }

  authenticate(user) {
    this.user = user;

    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('appPage').classList.add('active');

    const sidebarUser = document.getElementById('sidebarUser');
    if (sidebarUser) sidebarUser.textContent = user.name;

    this.router.navigate('dashboard');
    this.fetchReminders();
  }

  showLogin() {
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('appPage').classList.remove('active');
  }

  logout() {
    this.user = null;
    clearAuth();

    document.getElementById('appPage').classList.remove('active');
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('loginPassword').value = '';
  }

  registerRoutes() {
    this.router.on('dashboard', () => loadDashboardView());
    this.router.on('tasks', () => loadTasksView());
    this.router.on('categories', () => loadCategoriesView());
  }

  initViews() {
    initLoginView();
    initRegisterView();
    initTasksView();
    initCreateModal();
    initEditModal();
    initCategoryForm();
    initCategoryEditModal();
    this.initReminders();

    document.querySelectorAll('.nav-link[data-section]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = link.dataset.section;
        this.router.navigate(section);
      });
    });

    document.querySelectorAll('.btn-logout').forEach(btn => {
      btn.addEventListener('click', () => this.logout());
    });

    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    if (showRegister) showRegister.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('loginFormCard').style.display = 'none';
      document.getElementById('registerFormCard').style.display = 'block';
    });
    if (showLogin) showLogin.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('loginFormCard').style.display = 'block';
      document.getElementById('registerFormCard').style.display = 'none';
    });
  }

  initReminders() {
    this.reminders = [];

    const bellBtn = document.getElementById('bellBtn');
    const bellBadge = document.getElementById('bellBadge');
    const remindersClose = document.getElementById('remindersClose');
    const remindersModal = document.getElementById('remindersModal');

    if (bellBtn) {
      bellBtn.addEventListener('click', () => this.showReminders());
    }
    if (remindersClose) {
      remindersClose.addEventListener('click', () => { remindersModal.style.display = 'none'; });
    }
    if (remindersModal) {
      remindersModal.addEventListener('click', (e) => {
        if (e.target === remindersModal) remindersModal.style.display = 'none';
      });
    }

    this.fetchReminders();
    setInterval(() => this.fetchReminders(), 60000);
  }

  async fetchReminders() {
    if (!this.user) return;
    try {
      const reminders = await getReminders();
      this.reminders = reminders || [];
      const count = this.reminders.length;
      const badge = document.getElementById('bellBadge');
      if (badge) {
        if (count > 0) {
          badge.textContent = count;
          badge.style.display = 'flex';
        } else {
          badge.style.display = 'none';
        }
      }
      const counter = document.getElementById('reminderCounter');
      if (counter) {
        if (count > 0) {
          counter.textContent = `${count} vence${count !== 1 ? 'n' : ''} hoy`;
          counter.className = 'reminder-counter has-items';
        } else {
          counter.textContent = '';
          counter.className = 'reminder-counter';
        }
      }
    } catch (err) {
      console.error('[Recordatorios] Error al obtener:', err);
    }
  }

  showReminders() {
    const modal = document.getElementById('remindersModal');
    const body = document.getElementById('remindersBody');
    if (!modal || !body) return;

    if (this.reminders.length === 0) {
      body.innerHTML = `
        <div class="reminder-empty">
          <span class="big-icon">✅</span>
          <p>No hay tareas que venzan hoy</p>
          <p style="font-size:13px;margin-top:4px;">Todo al día</p>
        </div>`;
    } else {
      body.innerHTML = this.reminders.map(t => {
        const bg = t.category_color || '#E5E7EB';
        const due = formatDate(t.due_date);
        return `
          <div class="reminder-item">
            <div class="reminder-icon" style="background:${bg}20;">🔔</div>
            <div class="reminder-info">
              <div class="reminder-title">${t.title}</div>
              <div class="reminder-meta">
                ${due} · ${t.category_name || 'Sin categoría'} · ${t.priority === 'high' ? 'Alta' : t.priority === 'medium' ? 'Media' : 'Baja'} prioridad
              </div>
            </div>
          </div>`;
      }).join('');
    }

    modal.style.display = 'flex';
  }

  setupGlobalListeners() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const loginActive = document.getElementById('loginPage').classList.contains('active');
        const loginFormCard = document.getElementById('loginFormCard');
        if (loginActive && loginFormCard && loginFormCard.style.display !== 'none') {
          const btn = document.getElementById('loginButton');
          if (btn) btn.click();
        }
      }
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay').forEach(m => {
          if (m.style.display === 'flex') m.style.display = 'none';
        });
      }
    });
  }
}

export const app = new App();
