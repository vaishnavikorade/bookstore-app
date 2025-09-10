const { pool } = require('../config/db');

const User = {
  // Create user
  async createUser(username, email, password, role = 'user') {
    const sql = "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)";
    const [result] = await pool.query(sql, [username, email, password, role]);
    return result.insertId;
  },

  // Find by email
  async findByEmail(email) {
    const sql = "SELECT * FROM users WHERE email = ?";
    const [rows] = await pool.query(sql, [email]);
    return rows[0]; // ek hi user milega
  },

  findById: async (id) => {
    const sql = "SELECT * FROM users WHERE id = ?";
    const [rows] = await pool.query(sql, [id]);
    return rows[0];
  },

  // Find by username
  async findByUsername(username) {
    const sql = "SELECT * FROM users WHERE username = ?";
    const [rows] = await pool.query(sql, [username]);
    return rows[0];
  },

  // Get all users
  async getAll() {
    const sql = "SELECT * FROM users";
    const [rows] = await pool.query(sql);
    return rows;
  }
};

module.exports = User;