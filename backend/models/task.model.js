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

const findDueSoon = (userId, from, to) => {
  return _all(`
    SELECT t.id, t.title, t.due_date, t.priority,
           c.name AS category_name, c.color AS category_color
    FROM tasks t
    LEFT JOIN categories c ON t.category_id = c.id
    WHERE t.user_id = ? AND t.status != 'completed'
    AND t.due_date IS NOT NULL
    AND date(t.due_date) BETWEEN date(?) AND date(?)
    ORDER BY t.due_date ASC
  `, [userId, from, to]);
};

const findAllByUser = (userId) => {
  return _all(`
    SELECT t.id, t.user_id, t.category_id, t.title, t.description,
           t.status, t.priority, t.due_date,
           c.name AS category_name, c.color AS category_color
    FROM tasks t
    LEFT JOIN categories c ON t.category_id = c.id
    WHERE t.user_id = ?
    ORDER BY t.due_date ASC
  `, [userId]);
};

const findById = (id) => {
  return _first(`
    SELECT t.id, t.user_id, t.category_id, t.title, t.description,
           t.status, t.priority, t.due_date,
           c.name AS category_name, c.color AS category_color
    FROM tasks t
    LEFT JOIN categories c ON t.category_id = c.id
    WHERE t.id = ?
  `, [id]);
};

const create = ({ userId, title, description, status, priority, due_date, category_id }) => {
  const db = getDb();
  db.run(
    'INSERT INTO tasks (user_id, title, description, status, priority, due_date, category_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [userId, title, description, status, priority, due_date, category_id]
  );
  const id = db.exec('SELECT last_insert_rowid() AS id')[0].values[0][0];
  persistDb();
  return id ? findById(id) : null;
};

const update = (id, fields) => {
  const db = getDb();
  const entries = Object.entries(fields);
  const setClauses = entries.map(([k]) => `${k} = ?`);
  const values = entries.map(([, v]) => v);
  values.push(id);
  db.run(`UPDATE tasks SET ${setClauses.join(', ')} WHERE id = ?`, values);
  persistDb();
  return findById(id);
};

const remove = (id) => {
  const db = getDb();
  db.run('DELETE FROM tasks WHERE id = ?', [id]);
  persistDb();
};

module.exports = { findAllByUser, findById, create, update, remove, findDueSoon };
