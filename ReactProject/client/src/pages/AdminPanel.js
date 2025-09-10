import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Agar user admin nahi hai to usko home page bhej do
  if (!user || user.role !== "admin") {
    navigate("/");
    return null;
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📊 Admin Dashboard</h1>
      <p>Welcome, <b>{user.username}</b> (Role: {user.role})</p>

      <div style={{ marginTop: "20px" }}>
        <button onClick={logout}>Logout</button>
      </div>

      {/* Example sections */}
      <div style={{ marginTop: "30px" }}>
        <h2>📚 Manage Books</h2>
        <p>Add / Edit / Delete books</p>

        <h2>🗂 Manage Categories</h2>
        <p>Add / Edit / Delete categories</p>

        <h2>👥 Manage Users</h2>
        <p>View all registered users</p>

        <h2>📦 Orders</h2>
        <p>Check pending / completed / cancelled orders</p>
      </div>
    </div>
  );
};

export default AdminPanel;