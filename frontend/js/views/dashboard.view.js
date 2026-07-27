import { getTasks } from '../api/tasks.api.js';
import { showToast } from '../components/toast.js';

export async function loadDashboardView() {
  try {
    const tasks = await getTasks();
    renderDashboardStats(tasks);
  } catch (err) {
    showToast('Error al cargar dashboard: ' + err.message, 'error');
  }
}

function renderDashboardStats(tasks) {
  const total = tasks.length;
  const pending = tasks.filter(t => t.status === 'pending').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const highPriority = tasks.filter(t => t.priority === 'high' && t.status !== 'completed').length;

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statPending').textContent = pending;
  document.getElementById('statProgress').textContent = inProgress;
  document.getElementById('statDone').textContent = completed;

  const categories = {};
  tasks.forEach(t => {
    const name = t.category_name || 'Sin categoría';
    categories[name] = (categories[name] || 0) + 1;
  });

  const catEntries = Object.entries(categories);
  const catContainer = document.getElementById('categoryDistribution');
  if (catContainer) {
    catContainer.innerHTML = catEntries.map(([name, count]) => {
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      return `
        <div class="cat-item">
          <div class="cat-label">${name}</div>
          <div class="cat-bar-wrap"><div class="cat-bar cat-bar-primary" style="width:${pct}%"></div></div>
          <span>${count}</span>
        </div>
      `;
    }).join('');
  }

  document.getElementById('summaryHigh').textContent = highPriority + ' tareas';
  document.getElementById('summaryToday').textContent = pending + ' pendientes';

  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  document.getElementById('summaryPercent').textContent = pct + '%';
}

export default { loadDashboardView };
