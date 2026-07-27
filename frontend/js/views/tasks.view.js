import { getTasks, createTask, updateTask, deleteTask } from '../api/tasks.api.js';
import { getCategories } from '../api/categories.api.js';
import { renderTaskList } from '../components/taskCard.js';
import { openModal } from '../components/modal.js';
import { showToast } from '../components/toast.js';
import { RichEditor } from '../components/editor.js';
import { loadDashboardView } from './dashboard.view.js';

let createEditor = null;
let editEditor = null;

let allTasks = [];

export async function loadTasksView() {
  try {
    allTasks = await getTasks();
    await loadCategorySelect('filterCategoria');
    applyFilters();
  } catch (err) {
    showToast('Error al cargar tareas: ' + err.message, 'error');
  }
}

export function initTasksView() {
  const filterEstado = document.getElementById('filterEstado');
  const filterCategoria = document.getElementById('filterCategoria');
  const filterPrioridad = document.getElementById('filterPrioridad');
  const searchInput = document.getElementById('searchTask');
  const searchClear = document.getElementById('searchClear');

  if (filterEstado) filterEstado.addEventListener('change', applyFilters);
  if (filterCategoria) filterCategoria.addEventListener('change', applyFilters);
  if (filterPrioridad) filterPrioridad.addEventListener('change', applyFilters);

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      applyFilters();
      if (searchClear) searchClear.style.display = searchInput.value ? 'flex' : 'none';
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchClear.style.display = 'none';
        applyFilters();
      }
    });
  }
}

export function initCreateModal() {
  const form = document.getElementById('taskForm');
  const openBtn = document.getElementById('openCreateTaskBtn');
  const closeBtn = document.getElementById('createModalClose');
  const modal = document.getElementById('createModal');

  createEditor = new RichEditor('createEditor');

  if (openBtn) openBtn.addEventListener('click', () => openCreateModal());
  if (closeBtn) closeBtn.addEventListener('click', () => closeCreateModal());
  if (modal) modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCreateModal();
  });
  if (form) form.addEventListener('submit', handleCreateTask);
}

async function openCreateModal() {
  await loadCategorySelect('newCategory', null, 'Selecciona una categoría');
  if (createEditor) createEditor.clear();
  document.getElementById('createModal').style.display = 'flex';
}

function closeCreateModal() {
  document.getElementById('createModal').style.display = 'none';
  document.getElementById('taskForm').reset();
  if (createEditor) createEditor.clear();
  document.getElementById('formMsg').style.display = 'none';
}

export function initEditModal() {
  const modal = document.getElementById('editModal');
  if (!modal) return;

  editEditor = new RichEditor('editEditor');

  document.getElementById('editSaveBtn').addEventListener('click', handleEditTask);
  document.querySelector('.modal-close').addEventListener('click', () => closeEditModal());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeEditModal();
  });
}

async function handleCreateTask(e) {
  e.preventDefault();

  const title = document.getElementById('newTitle').value.trim();
  const description = createEditor ? createEditor.getValue() : '';
  const category_id = document.getElementById('newCategory').value;
  const priority = document.getElementById('newPriority').value;
  const due_date = document.getElementById('newDueDate').value;
  const msgDiv = document.getElementById('formMsg');

  if (!title) {
    msgDiv.textContent = 'El título es obligatorio.';
    msgDiv.className = 'form-msg error';
    msgDiv.style.display = 'block';
    return;
  }

  try {
    await createTask({ title, description, category_id: Number(category_id), priority, due_date: due_date || null });
    closeCreateModal();
    showToast('Tarea creada exitosamente', 'success');
    await loadTasksView();
    await loadDashboardView();
  } catch (err) {
    msgDiv.textContent = err.message;
    msgDiv.className = 'form-msg error';
    msgDiv.style.display = 'block';
  }
}

async function handleToggle(task) {
  const newStatus = task.status === 'completed' ? 'pending' : 'completed';
  try {
    await updateTask(task.id, { status: newStatus });
    await loadTasksView();
    await loadDashboardView();
  } catch (err) {
    showToast('Error al actualizar tarea: ' + err.message, 'error');
  }
}

async function handleEdit(task) {
  await loadCategorySelect('editCategory', task.category_id, 'Selecciona una categoría');

  document.getElementById('editId').value = task.id;
  document.getElementById('editTitle').value = task.title;
  if (editEditor) editEditor.setValue(task.description || '');
  document.getElementById('editCategory').value = task.category_id;
  document.getElementById('editStatus').value = task.status;
  document.getElementById('editPriority').value = task.priority;
  document.getElementById('editDueDate').value = task.due_date || '';

  document.getElementById('editModal').style.display = 'flex';
}

async function handleEditTask() {
  const id = Number(document.getElementById('editId').value);
  const data = {
    title: document.getElementById('editTitle').value.trim(),
    description: editEditor ? editEditor.getValue() : '',
    category_id: Number(document.getElementById('editCategory').value),
    status: document.getElementById('editStatus').value,
    priority: document.getElementById('editPriority').value,
    due_date: document.getElementById('editDueDate').value || null
  };

  try {
    await updateTask(id, data);
    closeEditModal();
    showToast('Tarea actualizada', 'success');
    await loadTasksView();
    await loadDashboardView();
  } catch (err) {
    showToast('Error al actualizar: ' + err.message, 'error');
  }
}

function closeEditModal() {
  document.getElementById('editModal').style.display = 'none';
}

async function handleDelete(id) {
  openModal({
    title: 'Eliminar tarea',
    content: '¿Estás seguro de eliminar esta tarea? Esta acción no se puede deshacer.',
    confirmText: 'Eliminar',
    onConfirm: async () => {
      try {
        await deleteTask(id);
        showToast('Tarea eliminada', 'success');
        await loadTasksView();
        await loadDashboardView();
      } catch (err) {
        showToast('Error al eliminar: ' + err.message, 'error');
      }
    }
  });
}

function applyFilters() {
  const estado = document.getElementById('filterEstado')?.value || '';
  const categoria = document.getElementById('filterCategoria')?.value || '';
  const prioridad = document.getElementById('filterPrioridad')?.value || '';
  const searchTerm = (document.getElementById('searchTask')?.value || '').toLowerCase().trim();

  let filtered = allTasks;

  if (estado) filtered = filtered.filter(t => t.status === estado);
  if (categoria) filtered = filtered.filter(t => String(t.category_id) === categoria);
  if (prioridad) filtered = filtered.filter(t => t.priority === prioridad);

  if (searchTerm) {
    filtered = filtered.filter(t => {
      const title = (t.title || '').toLowerCase();
      const desc = (t.description || '').toLowerCase();
      const catName = (t.category_name || '').toLowerCase();
      const status = (t.status || '').toLowerCase();
      const priority = (t.priority || '').toLowerCase();
      return title.includes(searchTerm) ||
             desc.includes(searchTerm) ||
             catName.includes(searchTerm) ||
             status.includes(searchTerm) ||
             priority.includes(searchTerm);
    });
  }

  renderTaskList(filtered, 'tasksList', handleToggle, handleEdit, handleDelete);
}

async function loadCategorySelect(selectId, selectedId = null, placeholder = 'Todas las categorías') {
  const select = document.getElementById(selectId);
  if (!select) return;

  try {
    const categories = await getCategories();
    select.innerHTML = `<option value="">${placeholder}</option>` +
      categories.map(c => `<option value="${c.id}" ${selectedId === c.id ? 'selected' : ''}>${c.name}</option>`).join('');
  } catch {
    select.innerHTML = '<option value="">Error al cargar categorías</option>';
  }
}
