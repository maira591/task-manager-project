import { formatDate, isExpired, isDueSoon, getRelativeDate } from '../utils/dateFormatter.js';
import { stripHtml, truncateText } from './editor.js';

function contrastText(hex) {
  if (!hex) return '#1F2937';
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const luma = 0.299 * r + 0.587 * g + 0.114 * b;
  return luma > 160 ? '#1F2937' : '#FFFFFF';
}

export function renderTaskCard(task, onToggle, onEdit, onDelete) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.dataset.id = task.id;

  const isCompleted = task.status === 'completed';
  const expired = !isCompleted && isExpired(task.due_date);
  const dueSoon = !isCompleted && isDueSoon(task.due_date);

  const priorityLabels = { low: '🟢 Baja', medium: '🟡 Media', high: '🔴 Alta' };
  const statusLabels = { 'pending': '⏳ Pendiente', 'in-progress': '🔄 En progreso', 'completed': '✅ Completada' };

  const catColor = task.category_color || '#EEF2FF';
  const catTextColor = contrastText(catColor);

  const descText = task.description ? truncateText(stripHtml(task.description), 200) : '';

  card.innerHTML = `
    <div class="task-checkbox ${isCompleted ? 'checked' : ''}" data-action="toggle">
      ${isCompleted ? '✓' : ''}
    </div>
    <div class="task-body">
      <div class="task-title ${isCompleted ? 'done' : ''}">${task.title}</div>
      <div class="task-meta">
        <span class="tag" style="background:${catColor};color:${catTextColor}">
          ${task.category_name || 'Sin categoría'}
        </span>
        <span class="tag tag-${task.priority}">${priorityLabels[task.priority] || task.priority}</span>
        <span class="tag tag-${task.status === 'in-progress' ? 'progreso' : task.status}">${statusLabels[task.status] || task.status}</span>
        ${task.due_date ? `<span class="tag ${expired ? 'tag-expired' : dueSoon ? 'tag-due-soon' : ''}" style="background:${expired ? '#FEE2E2' : dueSoon ? '#FEF3C7' : '#F3F4F6'};color:${expired ? '#DC2626' : dueSoon ? '#D97706' : '#4B5563'}">
          📅 ${formatDate(task.due_date)} (${getRelativeDate(task.due_date)})
        </span>` : ''}
      </div>
      ${descText ? `<div class="task-desc">${escHtml(descText)}</div>` : ''}
    </div>
    <div class="task-actions">
      <button class="btn btn-sm btn-edit" data-action="edit">✏️ Editar</button>
      <button class="btn btn-sm btn-danger" data-action="delete">🗑️</button>
    </div>
  `;

  card.querySelector('[data-action="toggle"]').addEventListener('click', (e) => {
    e.stopPropagation();
    onToggle(task);
  });
  card.querySelector('[data-action="edit"]').addEventListener('click', (e) => {
    e.stopPropagation();
    onEdit(task);
  });
  card.querySelector('[data-action="delete"]').addEventListener('click', (e) => {
    e.stopPropagation();
    onDelete(task.id);
  });

  return card;
}

function escHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

export function renderTaskList(tasks, containerId, onToggle, onEdit, onDelete) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!tasks || tasks.length === 0) {
    container.innerHTML = '<div style="text-align:center;color:#9CA3AF;padding:60px 20px;"><div style="font-size:48px;margin-bottom:12px;">📋</div><p style="font-size:16px;">No hay tareas que mostrar</p><p style="font-size:13px;margin-top:4px;">Crea una nueva tarea para empezar</p></div>';
    return;
  }

  const sorted = [...tasks].sort((a, b) => {
    const order = { 'pending': 0, 'in-progress': 1, 'completed': 2 };
    return (order[a.status] || 0) - (order[b.status] || 0);
  });

  container.innerHTML = '';
  sorted.forEach(task => {
    const card = renderTaskCard(task, onToggle, onEdit, onDelete);
    container.appendChild(card);
  });
}

export default { renderTaskCard, renderTaskList };
