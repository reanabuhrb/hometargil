const db = require('../config/db');

exports.findByUsername = async username => {
  const [rows] = await db.execute(
    'SELECT id, username, password, full_name, role FROM users WHERE username = ?',
    [username],
  );
  return rows[0];
};
