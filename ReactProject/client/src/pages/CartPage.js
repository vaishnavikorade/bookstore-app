import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link ,useNavigate} from 'react-router-dom';
import './CartPage.css'; 

function CartPage() {
  const navigate =useNavigate();
  const { cartItems, loadingCart, cartError, updateCartItemQuantity, removeCartItem, clearCart, getTotalItems, getTotalPrice } = useCart();
  const { user, loading: authLoading } = useAuth(); 

  if (authLoading || loadingCart) {
    return <div className="cart-page-loading">Loading cart...</div>;
  }

  if (!user) {
    return (
      <div className="cart-page-empty">
        <h2>Your Cart</h2>
        <p>Please <Link to="/login">log in</Link> to view your cart.</p>
      </div>
    );
  }

  if (cartError) {
    return <div className="cart-page-error">{cartError}</div>;
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page-empty">
        <h2>Your Cart</h2>
        <p>Your cart is empty. <Link to="/">Start shopping!</Link></p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Shopping Cart ({getTotalItems()} items)</h1>

      <div className="cart-items-list">
        {cartItems.map((item) => (
          <div key={item.cart_item_id} className="cart-item-card">
            <Link to={`/books/${item.book_id}`}>
              <img src={`http://localhost:5000/uploads/${item.image_url}`} alt={item.title} className="cart-item-image" />
            </Link>
            <div className="cart-item-details">
              <h3><Link to={`/books/${item.book_id}`}>{item.title}</Link></h3>
              <p>by {item.author}</p>
              <p>Price: {item.price}</p>
              <div className="cart-item-quantity-control">
                <button
                  onClick={() => updateCartItemQuantity(item.cart_item_id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateCartItemQuantity(item.cart_item_id, item.quantity + 1)}>+</button>
              </div>
              <p className="cart-item-subtotal">Subtotal: {(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button onClick={() => removeCartItem(item.cart_item_id)} className="remove-item-button">
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Cart Summary</h3>
        <p>Total Items: {getTotalItems()}</p>
        <p className="total-price">Total Price: {getTotalPrice()}</p>
        <div className="cart-actions">
          <button onClick={clearCart} className="clear-cart-button">Clear Cart</button>
          <button className="checkout-button" onClick={()=>navigate('/checkout',{state:{totalAmount:getTotalPrice()}})}>Proceed to Checkout</button> {/* Future feature */}
        </div>
      </div>
    </div>
  );
}

export default CartPage;