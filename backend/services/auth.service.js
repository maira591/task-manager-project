const userModel = require('../models/user.model');
const { hashPassword, comparePassword } = require('../utils/hashHelper');
const { generateToken } = require('../utils/jwtHelper');

const register = ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new Error('Todos los campos son obligatorios');
  }

  const existing = userModel.findByEmail(email);
  if (existing && existing.id) {
    throw new Error('El correo electrónico ya está registrado');
  }

  const hashed = hashPassword(password);
  const user = userModel.create({ name, email, password: hashed });
  const token = generateToken({ id: user.id, email: user.email });

  return { user, token };
};

const login = ({ email, password }) => {
  if (!email || !password) {
    throw new Error('Correo y contraseña son obligatorios');
  }

  const user = userModel.findByEmail(email);
  if (!user || !user.id) {
    throw new Error('Credenciales incorrectas');
  }

  const valid = comparePassword(password, user.password);
  if (!valid) {
    throw new Error('Credenciales incorrectas');
  }

  const token = generateToken({ id: user.id, email: user.email });
  return {
    user: { id: user.id, name: user.name, email: user.email },
    token
  };
};

module.exports = { register, login };
