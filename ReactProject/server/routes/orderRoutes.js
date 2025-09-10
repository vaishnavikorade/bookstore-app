const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const {auth}=require('../middlewares/authMiddleware');

router.post('/checkout',auth, orderController.placeOrder);
router.get('/order-history/:userId',auth, orderController.getOrderHistory);

module.exports = router;