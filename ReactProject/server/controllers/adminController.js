// adminController.js
const pool = require('../config/db'); // MySQL pool

// Get logged-in admin user
exports.getUser = async (req, res) => {
    try {
        const adminId = req.user.id; // middleware se aayega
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
};