// client/src/pages/AdminDashboard.js
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();

    // Simple check to ensure user is an admin
    useEffect(() => {
        const userRole = localStorage.getItem('userRole'); // Assuming you save the role in localStorage on login
        if (userRole !== 'admin') {
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div className="admin-dashboard-container">
            <h2>Admin Dashboard</h2>
            <nav className="admin-nav">
                <Link to="/admin/books">Manage Books</Link>
                <Link to="/admin/orders">Manage Orders</Link>
                <Link to="/admin/users">Manage Users</Link>
            </nav>
            <p>Welcome to the administration panel. Use the navigation to manage your bookstore.</p>
        </div>
    );
};

export default AdminDashboard;