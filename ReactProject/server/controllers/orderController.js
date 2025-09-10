const Order = require('../models/orderModel');

// Place Order Controller
exports.placeOrder = async (req, res) => {
  try {
    const userId =req.user.id;
    const {
      name,address,city, state,country,pincode,cardNumber,expiryDate,cvv,totalAmount,items
    }=req.body;

    if(!items||!Array.isArray(items)||items.length===0){
      return res.status(400).json({message:"No items in order"});
    }

    const result = await Order.createOrder({
      userId,name,address,city,state,country,pincode,cardNumber,expiryDate,cvv,totalAmount,items
     });
    const orderId=result.insertId;

    res.status(201).json({ message: 'Order placed successfully', orderId});
  } catch (err){
    console.error('Order Error:', err);
    res.status(500).json({ message: 'Failed to place order' });
  }
};

// Get Order History Controller
exports.getOrderHistory = async (req, res) => {
  try {
    const userId = req.params.userId;
    const orders = await Order.getOrdersByUser(userId);
    res.json(orders);
  } catch (err) {
    console.error('Fetch Error:', err);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};