const db = require('../config/db');

// DECIMAL arrives from MySQL as a string, so price is converted to a number
const toProduct = row => ({ ...row, price: Number(row.price) });

exports.findAll = async () => {
  const [rows] = await db.execute(
    'SELECT id, name, category, price, stock FROM products ORDER BY id',
  );
  return rows.map(toProduct);
};

exports.findById = async id => {
  const [rows] = await db.execute(
    'SELECT id, name, category, price, stock FROM products WHERE id = ?',
    [id],
  );
  return rows[0] && toProduct(rows[0]);
};

exports.findByIds = async ids => {
  if (ids.length === 0) return [];
  const placeholders = ids.map(() => '?').join(', ');
  const [rows] = await db.execute(
    `SELECT id, name, category, price, stock FROM products WHERE id IN (${placeholders})`,
    ids,
  );
  return rows.map(toProduct);
};
