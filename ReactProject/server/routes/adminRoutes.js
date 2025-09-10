// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const {getUser} =require('../controllers/adminController');
const adminAuth = require('../middlewares/adminAuthMiddleware');
const db = require('../config/db'); // MySQL connection


// --- Get logged-in admin user ---
router.get('/get-user', adminAuth, async (req, res) => {
  try {
    const adminId = req.user.id;
    const [rows] = await pool.promise().query(
      'SELECT id, username, email FROM users WHERE id = ?',
      [adminId]
    );
    if (!rows.length) return res.status(404).json({ message: 'User not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});


// --- Book Management ---

// Add a new book
router.post('/books', adminAuth, async (req, res) => {
  try {
    const { title, author, price, category_id } = req.body;

    const [result] = await db.promise().query(
      "INSERT INTO books (title, author, price, category_id) VALUES (?, ?, ?, ?)",
      [title, author, price, category_id]
    );

    res.json({ id: result.insertId, title, author, price, category_id });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// Update a book
router.put('/books/:id', adminAuth, async (req, res) => {
  try {
    const { title, author, price, category_id } = req.body;
    const bookId = req.params.id;

    const [result] = await db.promise().query(
      "UPDATE books SET title = ?, author = ?, price = ?, category_id = ? WHERE id = ?",
      [title, author, price, category_id, bookId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "Book not found" });
    }

    res.json({ msg: "Book updated successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// Delete a book
router.delete('/books/:id', adminAuth, async (req, res) => {
  try {
    const bookId = req.params.id;

    const [result] = await db.promise().query(
      "DELETE FROM books WHERE id = ?",
      [bookId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "Book not found" });
    }

    res.json({ msg: "Book deleted successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// --- Order Management ---

// Get all orders
router.get('/orders', adminAuth, async (req, res) => {
  try {
    const [orders] = await db.promise().query(
      `SELECT o.id, o.status, o.totalPrice, u.username 
       FROM orders o 
       JOIN users u ON o.user_id = u.id`
    );

    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// Update order status
router.put('/orders/:id/status', adminAuth, async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body;

    const [result] = await db.promise().query(
      "UPDATE orders SET status = ? WHERE id = ?",
      [status, orderId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "Order not found" });
    }

    res.json({ msg: "Order status updated successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// --- Dashboard Summary (For Admin Panel) ---
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const [[{ totalBooks }]] = await db.promise().query("SELECT COUNT(*) AS totalBooks FROM books");
    const [[{ totalOrders }]] = await db.promise().query("SELECT COUNT(*) AS totalOrders FROM orders");
    const [[{ totalUsers }]] = await db.promise().query("SELECT COUNT(*) AS totalUsers FROM users");
    const [[{ totalRevenue }]] = await db.promise().query("SELECT IFNULL(SUM(totalPrice),0) AS totalRevenue FROM orders WHERE status = 'Completed'");

    res.json({
      totalBooks,
      totalOrders,
      totalUsers,
      totalRevenue
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

module.exports = router;