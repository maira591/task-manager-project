const authService = require('../services/auth.service');
const { successResponse, errorResponse } = require('../utils/responseHelper');

const register = (req, res) => {
  try {
    const result = authService.register(req.body);
    return successResponse(res, result, 201);
  } catch (error) {
    return errorResponse(res, error.message, error.message.includes('obligatorios') ? 400 : 409);
  }
};

const login = (req, res) => {
  try {
    const result = authService.login(req.body);
    return successResponse(res, result);
  } catch (error) {
    return errorResponse(res, error.message, 401);
  }
};

module.exports = { register, login };
