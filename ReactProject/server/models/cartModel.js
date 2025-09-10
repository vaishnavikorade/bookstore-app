const { pool } = require('../config/db');

class Cart {
  static async getCartItemsByUserId(userId) {
    // Join with books table to get book details
    const [rows] = await pool.query(
      `SELECT ci.id as cart_item_id, ci.quantity, b.id as book_id, b.title, b.author, b.price, b.image_url
       FROM cart_items ci
       JOIN books b ON ci.book_id = b.id
       WHERE ci.user_id = ?`,
      [userId]
    );
    return rows;
  }

  static async findCartItem(userId, bookId) {
    const [rows] = await pool.query(
      'SELECT * FROM cart_items WHERE user_id = ? AND book_id = ?',
      [userId, bookId]
    );
    return rows[0];
  }

  static async addCartItem(userId, bookId, quantity) {
    const [result] = await pool.query(
      'INSERT INTO cart_items (user_id, book_id, quantity) VALUES (?, ?, ?)',
      [userId, bookId, quantity]
    );
    return result.insertId;
  }

  static async updateCartItemQuantity(cartItemId, quantity) {
    const [result] = await pool.query(
      'UPDATE cart_items SET quantity = ? WHERE id = ?',
      [quantity, cartItemId]
    );
    return result.affectedRows;
  }

  static async deleteCartItem(cartItemId) {
    const [result] = await pool.query(
      'DELETE FROM cart_items WHERE id = ?',
      [cartItemId]
    );
    return result.affectedRows;
  }

  static async clearCart(userId) {
    const [result] = await pool.query(
      'DELETE FROM cart_items WHERE user_id = ?',
      [userId]
    );
    return result.affectedRows;
  }
}

module.exports = Cart;