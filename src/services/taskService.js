const Task = require('../models/taskModel');

exports.createTask = async (userId, data) => {
  const insert = await Task.create({ user_id: userId, ...data });
  return { id: insert.insertId, ...data };
};

exports.listTasks = async (user) => {
  if (user.role === 'ADMIN') return Task.findAll();
  return Task.findByUserId(user.id);
};

exports.getTaskById = async (user, id) => {
  const task = await Task.findById(id);
  if (!task) {
    const err = new Error('Not found');
    err.status = 404;
    throw err;
  }
  if (user.role !== 'ADMIN' && task.user_id !== user.id) {
    const err = new Error('Forbidden');
    err.status = 403;
    throw err;
  }
  return task;
};

exports.updateTask = async (user, id, data) => {
  const task = await Task.findById(id);
  if (!task) {
    const err = new Error('Not found');
    err.status = 404;
    throw err;
  }
  if (user.role !== 'ADMIN' && task.user_id !== user.id) {
    const err = new Error('Forbidden');
    err.status = 403;
    throw err;
  }
  await Task.update(id, data);
  return { id: Number(id), ...data };
};

exports.deleteTask = async (id) => {
  await Task.remove(id);
};
