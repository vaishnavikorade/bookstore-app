import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './OrderHistoryPage.css';

function OrderHistoryPage() {
  const { user } = useAuth(); 
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`http://localhost:5000/api/orders/order-history/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data); 
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchOrderHistory();
    }
  }, [user]);

  if (loading) return <div>Loading your order history...</div>;

  if (orders.length === 0) {
    return <div>No previous orders found.</div>;
  }

  return (
    <div className="order-history">
      <h2>Your Order History</h2>
      {orders.map((order) => (
        <div key={order.order_id} className="order-card">
          <p><strong>Order ID:</strong> {order.order_id}</p>
          <p><strong>Date:</strong> {new Date(order.created_at).toLocaleDateString()}</p>
          <p><strong>Total:</strong> ₹{order.total_amount}</p>
          <h4>Books:</h4>
          <ul>
            {Array.isArray(order.books) && order.books.map((book,index) => (
              <li key={index}>
                {book.title} (Qty: {book.quantity})
              </li>
            ))}
          </ul>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default OrderHistoryPage;