import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext'; // To get user token

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, token } = useAuth(); // Get user and token from AuthContext
  const [cartItems, setCartItems] = useState([]);
  const [loadingCart, setLoadingCart] = useState(true);
  const [cartError, setCartError] = useState(null);

  // Function to fetch cart items
  const fetchCartItems = async () => {
    if (!user || !token) {
      setCartItems([]); // Clear cart if no user or token
      setLoadingCart(false);
      return;
    }

    setLoadingCart(true);
    try {
      const config = {
        headers: {
          'x-auth-token': token,
        },
      };
      const res = await axios.get('http://localhost:5000/api/cart', config);
      setCartItems(res.data);
      setCartError(null);
    } catch (err) {
      console.error('Error fetching cart items:', err.response?.data?.msg || err.message);
      setCartError('Failed to load cart items.');
      setCartItems([]);
    } finally {
      setLoadingCart(false);
    }
  };

  // Fetch cart items when user or token changes
  useEffect(() => {
    fetchCartItems();
  }, [user, token]); 

  const addToCart = async (bookId, quantity = 1) => {
    if (!user || !token) {
      setCartError('Please log in to add items to your cart.');
      return { success: false, message: 'Please log in to add items to your cart.' };
    }
    try {
      const config = {
        headers: {
          'x-auth-token': token,
        },
      };
      const res = await axios.post('http://localhost:5000/api/cart', { bookId, quantity }, config);
      fetchCartItems(); // Re-fetch cart items to update UI
      return { success: true, message: res.data.msg };
    } catch (err) {
      console.error('Error adding to cart:', err.response?.data?.msg || err.message);
      setCartError(err.response?.data?.msg || 'Failed to add item to cart.');
      return { success: false, message: err.response?.data?.msg || 'Failed to add item to cart.' };
    } finally {
         // Clear error after a short delay
        setTimeout(() => setCartError(null), 3000);
    }
  };

  const updateCartItemQuantity = async (cartItemId, quantity) => {
    if (!user || !token) return;
    try {
      const config = {
        headers: {
          'x-auth-token': token,
        },
      };
      await axios.put(`http://localhost:5000/api/cart/${cartItemId}`, { quantity }, config);
      fetchCartItems();
    } catch (err) {
      console.error('Error updating cart item quantity:', err.response?.data?.msg || err.message);
      setCartError(err.response?.data?.msg || 'Failed to update quantity.');
    } finally {
        setTimeout(() => setCartError(null), 3000);
    }
  };

  const removeCartItem = async (cartItemId) => {
    if (!user || !token) return;
    try {
      const config = {
        headers: {
          'x-auth-token': token,
        },
      };
      await axios.delete(`http://localhost:5000/api/cart/${cartItemId}`, config);
      fetchCartItems();
    } catch (err) {
      console.error('Error removing cart item:', err.response?.data?.msg || err.message);
      setCartError(err.response?.data?.msg || 'Failed to remove item.');
    } finally {
        setTimeout(() => setCartError(null), 3000);
    }
  };

  const clearCart = async () => {
    if (!user || !token) return;
    try {
      const config = {
        headers: {
          'x-auth-token': token,
        },
      };
      await axios.delete('http://localhost:5000/api/cart/clear', config);
      setCartItems([]);
      setCartError(null);
    } catch (err) {
      console.error('Error clearing cart:', err.response?.data?.msg || err.message);
      setCartError(err.response?.data?.msg || 'Failed to clear cart.');
    } finally {
        setTimeout(() => setCartError(null), 3000);
    }
  };

  const getTotalItems = () => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loadingCart,
        cartError,
        addToCart,
        updateCartItemQuantity,
        removeCartItem,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);