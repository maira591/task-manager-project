const categoryModel = require('../models/category.model');

const getAllByUser = (userId) => {
  return categoryModel.findAllByUser(userId);
};

const create = (userId, data) => {
  const { name, color } = data;

  if (!name || !name.trim()) {
    throw new Error('El nombre de la categoría es obligatorio');
  }

  const existing = categoryModel.findByNameAndUser(name.trim(), userId);
  if (existing && existing.id) {
    throw new Error('Ya existe una categoría con este nombre');
  }

  return categoryModel.create({
    userId,
    name: name.trim(),
    color: color || '#4A90D9'
  });
};

const update = (id, userId, data) => {
  const category = categoryModel.findById(id);
  if (!category) throw new Error('Categoría no encontrada');
  if (category.user_id !== userId) throw new Error('No tienes permiso para modificar esta categoría');

  const { name, color } = data;

  if (name !== undefined) {
    if (!name.trim()) throw new Error('El nombre de la categoría es obligatorio');
    const existing = categoryModel.findByNameAndUser(name.trim(), userId);
    if (existing && existing.id && existing.id !== id) {
      throw new Error('Ya existe una categoría con este nombre');
    }
  }

  return categoryModel.update(id, {
    name: name !== undefined ? name.trim() : category.name,
    color: color || category.color
  });
};

const remove = (id, userId) => {
  const category = categoryModel.findById(id);
  if (!category) throw new Error('Categoría no encontrada');
  if (category.user_id !== userId) throw new Error('No tienes permiso para eliminar esta categoría');

  const taskCount = categoryModel.countTasksByCategory(id);
  if (taskCount > 0) {
    throw new Error('No se puede eliminar una categoría con tareas asociadas');
  }

  categoryModel.remove(id);
};

module.exports = { getAllByUser, create, update, remove };
