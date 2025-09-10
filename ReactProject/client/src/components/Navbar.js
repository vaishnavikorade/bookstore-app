import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import auth context
import { useCart } from '../context/CartContext'; // Import cart context
import './Navbar.css';

function Navbar() {
  const { user, logout } = useAuth(); // Get user and logout from AuthContext
  const { getTotalItems } = useCart(); // Get cart items count

  console.log("Navbar user:", user);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Bookstore</Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        {user && user.role === "admin" && (
          <li><Link to="/admin/panel">Admin Panel</Link></li>
        )}
        <li><Link to="/cart">Cart ({getTotalItems()})</Link></li>
        {user ? (
          <>
            <li>Hello, {user.username}</li>
            <li><button onClick={logout} className="logout-button">Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;