const db = require('./db');

exports.create = async ({ user_id, title, description, status }) => {
  const [res] = await db.execute(
    'INSERT INTO tasks (user_id, title, description, status) VALUES (?, ?, ?, ?)',
    [user_id, title, description || null, status || 'pending']
  );
  return res;
};

exports.findByUserId = async (userId) => {
  const [rows] = await db.execute('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC', [userId]);
  return rows;
};

exports.findAll = async () => {
  const [rows] = await db.execute('SELECT * FROM tasks ORDER BY created_at DESC');
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute('SELECT * FROM tasks WHERE id = ?', [id]);
  return rows[0];
};

exports.update = async (id, data) => {
  const allowed = ['title', 'description', 'status'];
  const updates = allowed.filter((k) => Object.prototype.hasOwnProperty.call(data, k));
  if (updates.length === 0) return;

  const fields = updates.map((k) => `${k} = ?`);
  const values = updates.map((k) => data[k]);
  values.push(id);

  await db.execute(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`, values);
};

exports.remove = async (id) => {
  await db.execute('DELETE FROM tasks WHERE id = ?', [id]);
};
