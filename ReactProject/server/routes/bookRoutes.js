const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { auth,authorizeRoles } = require('../middlewares/authMiddleware'); // Import auth middleware

router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBookById);

// Protect these routes with authentication and role-based authorization
router.post('/', auth, authorizeRoles('admin'), bookController.createBook);
router.put('/:id', auth, authorizeRoles('admin'), bookController.updateBook);
router.delete('/:id', auth, authorizeRoles('admin'), bookController.deleteBook);

module.exports = router;