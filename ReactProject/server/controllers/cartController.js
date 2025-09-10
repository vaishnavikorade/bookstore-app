const Cart = require('../models/cartModel');
const Book = require('../models/bookModel');
const {pool} = require('../config/db');


exports.getCartItems = async (req, res) => {
  try {
    const cartItems = await Cart.getCartItemsByUserId(req.user.id);
    res.json(cartItems);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};


exports.addCartItem = async (req, res) => {
  const { bookId, quantity } = req.body;
  const userId = req.user.id;

  if (!bookId || !quantity || quantity <= 0) {
    return res.status(400).json({ msg: 'Please provide bookId and a valid quantity' });
  }

  try {
    // Check if book exists and has enough stock
    const book = await Book.getBookById(bookId);
    if (!book) {
      return res.status(404).json({ msg: 'Book not found' });
    }
    if (book.stock < quantity) {
      return res.status(400).json({ msg: `Insufficient stock for ${book.title}. Available: ${book.stock}` });
    }

    // Check if item already in cart
    let cartItem = await Cart.findCartItem(userId, bookId);

    if (cartItem) {
      // If exists, update quantity
      const newQuantity = cartItem.quantity + quantity;
      if (book.stock < newQuantity) {
        return res.status(400).json({ msg: `Adding <span class="math-inline">\{quantity\} to cart would exceed available stock \(</span>{book.stock}). Current in cart: ${cartItem.quantity}` });
      }
      await Cart.updateCartItemQuantity(cartItem.id, newQuantity);
      res.json({ msg: 'Cart item quantity updated successfully' });
    } else {
      // If not exists, add new item
      await Cart.addCartItem(userId, bookId, quantity);
      res.status(201).json({ msg: 'Book added to cart successfully' });
    }
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:cartItemId
// @access  Private
exports.updateCartItem = async (req, res) => {
  const { quantity } = req.body;
  const { cartItemId } = req.params;
  const userId = req.user.id;

  if (!quantity || quantity <= 0) {
    return res.status(400).json({ msg: 'Please provide a valid quantity' });
  }

  try {
    // Verify cart item belongs to user and get book details for stock check
    const [rows] = await pool.query(
       `SELECT ci.id, ci.user_id, ci.book_id, b.stock FROM cart_items ci JOIN books b ON ci.book_id = b.id WHERE ci.id = ?`,
        [cartItemId]
    );
    const itemToUpdate = rows[0];

    if (!itemToUpdate || itemToUpdate.user_id !== userId) {
        return res.status(404).json({ msg: 'Cart item not found or does not belong to you' });
    }

    if (itemToUpdate.stock < quantity) {
      return res.status(400).json({ msg: `Cannot update quantity to ${quantity}. Only ${itemToUpdate.stock} available.` });
    }

    const affectedRows = await Cart.updateCartItemQuantity(cartItemId, quantity);
    if (affectedRows === 0) {
      return res.status(404).json({ msg: 'Cart item not found' });
    }
    res.json({ msg: 'Cart item quantity updated successfully' });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete item from cart
// @route   DELETE /api/cart/:cartItemId
// @access  Private
exports.deleteCartItem = async (req, res) => {
  const { cartItemId } = req.params;
  const userId = req.user.id;

  try {
    // Verify cart item belongs to user before deleting
    const [rows] = await pool.query(
        `SELECT id, user_id FROM cart_items WHERE id = ?`,
        [cartItemId]
    );
    const itemToDelete = rows[0];

    if (!itemToDelete || itemToDelete.user_id !== userId) {
        return res.status(404).json({ msg: 'Cart item not found or does not belong to you' });
    }

    const affectedRows = await Cart.deleteCartItem(cartItemId);
    if (affectedRows === 0) {
      return res.status(404).json({ msg: 'Cart item not found' });
    }
    res.json({ msg: 'Cart item removed successfully' });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Clear user's cart
// @route   DELETE /api/cart/clear
// @access  Private
exports.clearUserCart = async (req, res) => {
  const userId = req.user.id;
  try {
    await Cart.clearCart(userId);
    res.json({ msg: 'Cart cleared successfully' });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};