const { pool } = require('../config/db');

class Book {
  static async getAllBooks() {
    const [rows] = await pool.query('SELECT * FROM books');
    return rows;
  }

  static async getBookById(id) {
    const [rows] = await pool.query('SELECT * FROM books WHERE id = ?', [id]);
    return rows[0];
  }

  static async createBook(title, author, genre, price, stock, imageUrl) {
    const [result] = await pool.query(
      'INSERT INTO books (title, author, genre, price, stock, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      [title, author, genre, price, stock, imageUrl]
    );
    return result.insertId;
  }

  static async updateBook(id, title, author, genre, price, stock, imageUrl) {
    const [result] = await pool.query(
      'UPDATE books SET title = ?, author = ?, genre = ?, price = ?, stock = ?, image_url = ? WHERE id = ?',
      [title, author, genre, price, stock, imageUrl, id]
    );
    return result.affectedRows;
  }

  static async deleteBook(id) {
    const [result] = await pool.query('DELETE FROM books WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Book;