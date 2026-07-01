const pool = require('../config/db');

async function listTasks({ ownerId }) {
  const { rows } = await pool.query(
    `SELECT id, title, description, status, owner_id, assignee_id, created_at, updated_at
     FROM tasks WHERE owner_id = $1 ORDER BY created_at DESC`,
    [ownerId]
  );
  return rows;
}

async function getTaskById(id) {
  const { rows } = await pool.query(`SELECT * FROM tasks WHERE id = $1`, [id]);
  return rows[0] || null;
}

async function createTask({ title, description, status, ownerId }) {
  const { rows } = await pool.query(
    `INSERT INTO tasks (title, description, status, owner_id)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [title, description || null, status || 'todo', ownerId]
  );
  return rows[0];
}

async function updateTask(id, fields) {
  const { title, description, status, assigneeId } = fields;
  const { rows } = await pool.query(
    `UPDATE tasks SET
       title = COALESCE($1, title),
       description = COALESCE($2, description),
       status = COALESCE($3, status),
       assignee_id = COALESCE($4, assignee_id),
       updated_at = now()
     WHERE id = $5
     RETURNING *`,
    [title, description, status, assigneeId, id]
  );
  return rows[0] || null;
}

async function deleteTask(id) {
  const { rowCount } = await pool.query(`DELETE FROM tasks WHERE id = $1`, [id]);
  return rowCount > 0;
}

async function assignTask(id, assigneeId) {
  const { rows } = await pool.query(
    `UPDATE tasks SET assignee_id = $1, updated_at = now() WHERE id = $2 RETURNING *`,
    [assigneeId, id]
  );
  return rows[0] || null;
}

module.exports = {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  assignTask,
};
