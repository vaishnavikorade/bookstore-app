const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { auth } = require('../middlewares/authMiddleware');

// All cart routes require authentication
router.get('/', auth, cartController.getCartItems);
router.post('/', auth, cartController.addCartItem);
router.put('/:cartItemId', auth, cartController.updateCartItem);
router.delete('/clear', auth, cartController.clearUserCart);  
router.delete('/:cartItemId', auth, cartController.deleteCartItem);


module.exports = router;