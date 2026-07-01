const taskModel = require('../models/taskModel');
const { findUserById } = require('../models/userModel');

async function list(req, res, next) {
  try {
    const tasks = await taskModel.listTasks({ ownerId: req.user.id });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    const task = await taskModel.getTaskById(req.params.id);
    if (!task || task.owner_id !== req.user.id) {
      return res.status(404).json({ error: 'Tâche introuvable' });
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const task = await taskModel.createTask({ ...req.body, ownerId: req.user.id });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const existing = await taskModel.getTaskById(req.params.id);
    if (!existing || existing.owner_id !== req.user.id) {
      return res.status(404).json({ error: 'Tâche introuvable' });
    }
    const task = await taskModel.updateTask(req.params.id, req.body);
    res.json(task);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const existing = await taskModel.getTaskById(req.params.id);
    if (!existing || existing.owner_id !== req.user.id) {
      return res.status(404).json({ error: 'Tâche introuvable' });
    }
    await taskModel.deleteTask(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

async function assign(req, res, next) {
  try {
    const existing = await taskModel.getTaskById(req.params.id);
    if (!existing || existing.owner_id !== req.user.id) {
      return res.status(404).json({ error: 'Tâche introuvable' });
    }

    const assignee = await findUserById(req.body.assigneeId);
    if (!assignee) {
      return res.status(400).json({ error: 'Utilisateur assigné introuvable' });
    }

    const task = await taskModel.assignTask(req.params.id, req.body.assigneeId);
    res.json(task);
  } catch (err) {
    next(err);
  }
}

module.exports = { list, getOne, create, update, remove, assign };
