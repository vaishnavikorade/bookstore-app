import React, { useState } from 'react';
import axios from 'axios';
import './CheckoutFormPage.css';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CheckoutFormPage({ totalAmount }) {
  const [formData, setFormData] = useState({
    name: '', address: '', city: '', state: '', country: '',
    pincode: '', cardNumber: '', expiryDate: '', cvv: ''
  });

  const {cartItems}=useCart();
  const navigate=useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const response = await axios.post('http://localhost:5000/api/orders/checkout', {
        ...formData,
        totalAmount,
        items:cartItems.map(item=>({
          bookId:item.book_id,
          quantity:item.quantity
        }))
      }, {
        headers: { Authorization: `Bearer ${token} `}
      });

      alert(response.data.message || 'Order placed successfully!');
      navigate('/order-history');
    } catch (error) {
      console.error(error);
      alert('Order failed');
    }
  };

  return (
    <div className="checkout-page">
    <form onSubmit={handleSubmit}>
      <h3>Checkout Form</h3>
      {Object.keys(formData).map((field) => (
        <input
          key={field}
          name={field}
          placeholder={field}
          value={formData[field]}
          onChange={handleChange}
          required
        />
      ))}
      <button type="submit">Place Order</button>
    </form>
    </div>
  );
}

export default CheckoutFormPage;