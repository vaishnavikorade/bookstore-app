import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminPanel.css";

const AdminPanel = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // State for books
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    genre: "",
    price: "",
    stock: "",
    image_url: "",
  });

  // State for users
  const [users, setUsers] = useState([]);

  // State for orders
  const [orders, setOrders] = useState([]);

  console.log("Current user:", user);

  // Fetch all data on mount
  useEffect(() => {
    if (!user || user.role !== "admin") {
      console.log("Access denied. Admins only.");
      // navigate("/");
      return (
        <h1>Access denied</h1>
      );
    }
    fetchBooks();
    fetchUsers();
    fetchOrders();
  }, [user, navigate]);

  // Fetch books
  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data);
    } catch (err) {
      setBooks([]);
    }
  };

  // Add book
  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/books", newBook);
      setNewBook({
        title: "",
        author: "",
        genre: "",
        price: "",
        stock: "",
        image_url: "",
      });
      fetchBooks();
    } catch (err) {
      alert("Error adding book");
    }
  };

  // Delete book
  const handleDeleteBook = async (id) => {
    if (window.confirm("Delete this book?")) {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      fetchBooks();
    }
  };

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (err) {
      setUsers([]);
    }
  };

  // Fetch orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");
      setOrders(res.data);
    } catch (err) {
      setOrders([]);
    }
  };

  return (
    <div className="admin-panel-container" style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📊 Admin Dashboard</h1>
      <p>
        Welcome, <b>{user.username}</b> (Role: {user.role})
      </p>
      <div style={{ marginTop: "20px" }}>
        <button onClick={logout}>Logout</button>
      </div>

      {/* Books Section */}
      <div className="admin-section" style={{ marginTop: "30px" }}>
        <h2>📚 Manage Books</h2>
        <form onSubmit={handleAddBook} style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Title"
            value={newBook.title}
            onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Author"
            value={newBook.author}
            onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Genre"
            value={newBook.genre}
            onChange={(e) => setNewBook({ ...newBook, genre: e.target.value })}
          />
          <input
            type="number"
            placeholder="Price"
            value={newBook.price}
            onChange={(e) => setNewBook({ ...newBook, price: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Stock"
            value={newBook.stock}
            onChange={(e) => setNewBook({ ...newBook, stock: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Image URL"
            value={newBook.image_url}
            onChange={(e) => setNewBook({ ...newBook, image_url: e.target.value })}
          />
          <button type="submit">Add Book</button>
        </form>
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.genre}</td>
                <td>{book.price}</td>
                <td>{book.stock}</td>
                <td>
                  {book.image_url && (
                    <img src={book.image_url} alt={book.title} width="40" />
                  )}
                </td>
                <td>
                  {/* Add edit functionality as needed */}
                  <button onClick={() => handleDeleteBook(book.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Users Section */}
      <div className="admin-section" style={{ marginTop: "30px" }}>
        <h2>👥 Manage Users</h2>
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Orders Section */}
      <div className="admin-section" style={{ marginTop: "30px" }}>
        <h2>📦 Orders</h2>
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>User ID</th>
              <th>Total Amount</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id || o.order_id}>
                <td>{o.id || o.order_id}</td>
                <td>{o.user_id}</td>
                <td>{o.total_amount}</td>
                <td>{o.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;