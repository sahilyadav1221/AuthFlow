const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const SALT_ROUNDS = 10;

exports.register = async ({ email, password }) => {
  const existing = await User.findByEmail(email);
  if (existing) {
    const err = new Error('Email already in use');
    err.status = 400;
    throw err;
  }
  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  return User.create({ email, password: hashed, role: 'USER' });
};

exports.login = async ({ email, password }) => {
  const user = await User.findByEmail(email);
  if (!user) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const payload = { id: user.id, email: user.email, role: user.role };
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
  return { accessToken };
};
