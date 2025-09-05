const pool = require('../config/database');

const Product = {
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM products');
    return rows;
  },

  async getById(id) {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  },

  async create({ name, description, price }) {
    const [result] = await pool.query(
      'INSERT INTO products (name, description, price) VALUES (?, ?, ?)',
      [name, description, price]
    );
    return this.getById(result.insertId);
  },

  async update(id, { name, description, price }) {
    await pool.query(
      'UPDATE products SET name = ?, description = ?, price = ? WHERE id = ?',
      [name, description, price, id]
    );
    return this.getById(id);
  },

  async delete(id) {
    const product = await this.getById(id);
    await pool.query('DELETE FROM products WHERE id = ?', [id]);
    return product;
  }
};

module.exports = Product;