const tasksService = require('../services/tasks.service');
const { successResponse, errorResponse } = require('../utils/responseHelper');

const getAll = (req, res) => {
  try {
    const tasks = tasksService.getAllByUser(req.user.id);
    return successResponse(res, tasks);
  } catch (error) {
    return errorResponse(res, error.message);
  }
};

const getById = (req, res) => {
  try {
    const task = tasksService.getById(Number(req.params.id), req.user.id);
    return successResponse(res, task);
  } catch (error) {
    const status = error.message.includes('no encontrada') ? 404 : 403;
    return errorResponse(res, error.message, status);
  }
};

const create = (req, res) => {
  try {
    const newTask = tasksService.create(req.user.id, req.body);
    return successResponse(res, newTask, 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
};

const update = (req, res) => {
  try {
    const updated = tasksService.update(Number(req.params.id), req.user.id, req.body);
    return successResponse(res, updated);
  } catch (error) {
    const status = error.message.includes('no encontrada') ? 404 : 403;
    return errorResponse(res, error.message, status);
  }
};

const getReminders = (req, res) => {
  try {
    const reminders = tasksService.getRemindersByUser(req.user.id);
    return successResponse(res, reminders);
  } catch (error) {
    return errorResponse(res, error.message);
  }
};

const remove = (req, res) => {
  try {
    tasksService.remove(Number(req.params.id), req.user.id);
    return successResponse(res, { message: 'Tarea eliminada correctamente' });
  } catch (error) {
    const status = error.message.includes('no encontrada') ? 404 : 403;
    return errorResponse(res, error.message, status);
  }
};

module.exports = { getAll, getById, create, update, remove, getReminders };
