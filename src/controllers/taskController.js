const TaskService = require('../services/taskService');

exports.createTask = async (req, res, next) => {
  try {
    const task = await TaskService.createTask(req.user.id, req.body);
    res.status(201).json({ message: 'Task created', task });
  } catch (err) {
    next(err);
  }
};

exports.listTasks = async (req, res, next) => {
  try {
    const tasks = await TaskService.listTasks(req.user);
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await TaskService.getTaskById(req.user, req.params.id);
    res.json({ task });
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const updated = await TaskService.updateTask(req.user, req.params.id, req.body);
    res.json({ message: 'Task updated', updated });
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    await TaskService.deleteTask(req.params.id);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};
