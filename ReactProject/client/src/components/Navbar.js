import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import auth context
import { useCart } from '../context/CartContext'; // Import cart context
import './Navbar.css';

function Navbar() {
  const { user, logout, isAdmin } = useAuth(); // Get user, logout, isAdmin from AuthContext
  const { getTotalItems } = useCart(); // Get cart items count

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Bookstore</Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        {/* {isAdmin && <li><Link to="/admin">Admin Panel</Link></li>} Show only if admin */}
        <li><Link to="/cart">Cart ({getTotalItems()})</Link></li> {/* Display item count */}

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