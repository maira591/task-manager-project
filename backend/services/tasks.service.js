const taskModel = require('../models/task.model');
const categoryModel = require('../models/category.model');

const STATUSES = ['pending', 'in-progress', 'completed'];
const PRIORITIES = ['low', 'medium', 'high'];

const getAllByUser = (userId) => {
  return taskModel.findAllByUser(userId);
};

const getById = (id, userId) => {
  const task = taskModel.findById(id);
  if (!task) throw new Error('Tarea no encontrada');
  if (task.user_id !== userId) throw new Error('No tienes permiso para acceder a esta tarea');
  return task;
};

const create = (userId, data) => {
  const { title, description, status, priority, due_date, category_id } = data;

  if (!title || !title.trim()) {
    throw new Error('El título de la tarea es obligatorio');
  }
  if (!category_id) {
    throw new Error('La tarea debe tener una categoría asignada');
  }

  const category = categoryModel.findById(category_id);
  if (!category) throw new Error('La categoría especificada no existe');

  if (category.user_id !== userId) {
    throw new Error('No tienes permiso para usar esta categoría');
  }

  const finalStatus = status && STATUSES.includes(status) ? status : 'pending';
  const finalPriority = priority && PRIORITIES.includes(priority) ? priority : 'medium';

  return taskModel.create({
    userId,
    title: title.trim(),
    description: description || null,
    status: finalStatus,
    priority: finalPriority,
    due_date: due_date || null,
    category_id
  });
};

const update = (id, userId, data) => {
  const task = taskModel.findById(id);
  if (!task) throw new Error('Tarea no encontrada');
  if (task.user_id !== userId) throw new Error('No tienes permiso para modificar esta tarea');

  const allowed = {};
  if (data.title !== undefined) {
    if (!data.title.trim()) throw new Error('El título no puede estar vacío');
    allowed.title = data.title.trim();
  }
  if (data.description !== undefined) allowed.description = data.description;
  if (data.status !== undefined) {
    if (!STATUSES.includes(data.status)) throw new Error('Estado inválido');
    allowed.status = data.status;
  }
  if (data.priority !== undefined) {
    if (!PRIORITIES.includes(data.priority)) throw new Error('Prioridad inválida');
    allowed.priority = data.priority;
  }
  if (data.due_date !== undefined) allowed.due_date = data.due_date;
  if (data.category_id !== undefined) {
    const category = categoryModel.findById(data.category_id);
    if (!category) throw new Error('La categoría especificada no existe');
    if (category.user_id !== userId) throw new Error('No tienes permiso para usar esta categoría');
    allowed.category_id = data.category_id;
  }

  if (Object.keys(allowed).length === 0) throw new Error('No hay campos válidos para actualizar');

  return taskModel.update(id, allowed);
};

const getRemindersByUser = (userId) => {
  const today = new Date();
  const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return taskModel.findDueSoon(userId, fmt(today), fmt(today));
};

const remove = (id, userId) => {
  const task = taskModel.findById(id);
  if (!task) throw new Error('Tarea no encontrada');
  if (task.user_id !== userId) throw new Error('No tienes permiso para eliminar esta tarea');
  taskModel.remove(id);
};

module.exports = { getAllByUser, getById, create, update, remove, getRemindersByUser };
