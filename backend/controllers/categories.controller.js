const categoriesService = require('../services/categories.service');
const { successResponse, errorResponse } = require('../utils/responseHelper');

const getAll = (req, res) => {
  try {
    const categories = categoriesService.getAllByUser(req.user.id);
    return successResponse(res, categories);
  } catch (error) {
    return errorResponse(res, error.message);
  }
};

const create = (req, res) => {
  try {
    const newCategory = categoriesService.create(req.user.id, req.body);
    return successResponse(res, newCategory, 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
};

const update = (req, res) => {
  try {
    const updated = categoriesService.update(Number(req.params.id), req.user.id, req.body);
    return successResponse(res, updated);
  } catch (error) {
    const status = error.message.includes('no encontrada') ? 404 : 403;
    return errorResponse(res, error.message, status);
  }
};

const remove = (req, res) => {
  try {
    categoriesService.remove(Number(req.params.id), req.user.id);
    return successResponse(res, { message: 'Categoría eliminada correctamente' });
  } catch (error) {
    const status = error.message.includes('no encontrada') ? 404 : 400;
    return errorResponse(res, error.message, status);
  }
};

module.exports = { getAll, create, update, remove };
