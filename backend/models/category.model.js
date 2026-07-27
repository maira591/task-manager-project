const { getDb, persistDb } = require('../config/database');

function _all(sql, params = []) {
  const db = getDb();
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function _first(sql, params = []) {
  const db = getDb();
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const row = stmt.step() ? stmt.getAsObject() : null;
  stmt.free();
  return row;
}

const findAllByUser = (userId) => {
  return _all('SELECT * FROM categories WHERE user_id = ? ORDER BY name ASC', [userId]);
};

const findByNameAndUser = (name, userId) => {
  return _first('SELECT * FROM categories WHERE name = ? AND user_id = ?', [name, userId]);
};

const findById = (id) => {
  return _first('SELECT * FROM categories WHERE id = ?', [id]);
};

const create = ({ userId, name, color }) => {
  const db = getDb();
  db.run('INSERT INTO categories (user_id, name, color) VALUES (?, ?, ?)', [userId, name, color]);
  const id = db.exec('SELECT last_insert_rowid() AS id')[0].values[0][0];
  persistDb();
  return { id, user_id: userId, name, color };
};

const update = (id, { name, color }) => {
  const db = getDb();
  db.run('UPDATE categories SET name = ?, color = ? WHERE id = ?', [name, color, id]);
  persistDb();
  return findById(id);
};

const remove = (id) => {
  const db = getDb();
  db.run('DELETE FROM categories WHERE id = ?', [id]);
  persistDb();
};

const countTasksByCategory = (categoryId) => {
  const db = getDb();
  const stmt = db.prepare('SELECT COUNT(*) AS count FROM tasks WHERE category_id = ?');
  stmt.bind([categoryId]);
  const row = stmt.step() ? stmt.getAsObject() : { count: 0 };
  stmt.free();
  return row.count;
};

module.exports = { findAllByUser, findByNameAndUser, findById, create, update, remove, countTasksByCategory };
