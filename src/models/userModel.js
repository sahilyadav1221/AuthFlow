const db = require('./db');

exports.create = async ({ email, password, role }) => {
  const [res] = await db.execute('INSERT INTO users (email, password, role) VALUES (?, ?, ?)', [email, password, role]);
  return res;
};

exports.findByEmail = async (email) => {
  const [rows] = await db.execute('SELECT id, email, password, role FROM users WHERE email = ?', [email]);
  return rows[0];
};

exports.findById = async (id) => {
  const [rows] = await db.execute('SELECT id, email, role FROM users WHERE id = ?', [id]);
  return rows[0];
};
