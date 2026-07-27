const { getDb, persistDb } = require('../config/database');

function _first(sql, params = []) {
  const db = getDb();
  const stmt = db.prepare(sql);
  stmt.bind(params);
  if (stmt.step()) {
    const row = stmt.getAsObject();
    stmt.free();
    return row && row.id ? row : null;
  }
  stmt.free();
  return null;
}

const findById = (id) => {
  return _first('SELECT id, name, email FROM users WHERE id = ?', [id]);
};

const findByEmail = (email) => {
  return _first('SELECT * FROM users WHERE email = ?', [email]);
};

const create = ({ name, email, password }) => {
  const db = getDb();
  db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password]);
  const id = db.exec('SELECT last_insert_rowid() AS id')[0].values[0][0];
  persistDb();
  return { id, name, email };
};

module.exports = { findById, findByEmail, create };
