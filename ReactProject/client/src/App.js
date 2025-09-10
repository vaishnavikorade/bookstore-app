import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BookDetailsPage from './pages/BookDetailsPage';
import AddBookPage from './pages/AddBookPage';
import RegisterPage from './pages/RegisterPage'; 
import LoginPage from './pages/LoginPage';     
import CartPage from './pages/CartPage'; 
import CheckoutFormPage from './pages/CheckoutFormPage';   
import OrderHistoryPage from './pages/OrderHistoryPage';   
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute'; 
import { AuthProvider } from './context/AuthContext'; 
import { CartProvider } from './context/CartContext';
import AdminDashboard from './pages/AdminDashboard';
import ManageBooksPage from './pages/ManageBooksPage';
import AdminRoute from './components/AdminRoute';
import AdminPanel from './pages/AdminPanel';
import './App.css';

function App() {
  return (
   <Router>
      {/* Wrap the entire app with AuthProvider and CartProvider */}
      <AuthProvider>
        <CartProvider>
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/books/:id" element={<BookDetailsPage />} />

              {/* Public Auth Routes */}
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />

              {/* Protected Cart Route */}
              <Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
              <Route path="/checkout" element={<ProtectedRoute><CheckoutFormPage/></ProtectedRoute>}/>
              <Route path="/order-history" element={<ProtectedRoute><OrderHistoryPage/></ProtectedRoute>}/>

              {/* Admin Protected Routes */}
            
              <Route path="/admin/panel" element={<AdminRoute><AdminPanel/></AdminRoute>}/>
              <Route path="/admin"element={<AdminRoute><AdminDashboard/></AdminRoute>}/>
              <Route path="/admin/books"element={<AdminRoute><ManageBooksPage/></AdminRoute>}/>
              <Route path="/admin/add" element={<ProtectedRoute adminOnly={true}><AddBookPage /></ProtectedRoute>} />
            
              

            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;