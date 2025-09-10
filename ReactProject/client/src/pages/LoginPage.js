import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './FormPage.css';
import axios from 'axios';

function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setMessageType('');

    const { email, password } = formData;

    try{
      const response=await axios.post('http://localhost:5000/api/auth/login',{
       email,
       password
      });

    
    const{ token,user} =response.data;
    if(!token){     
    setMessage('Login failed. No token received.');
    setMessageType('error');
    return;
  }
    localStorage.setItem('token',token); 
      const role = user.role?.toLowerCase(); // safe check
      if (role === "admin") {
        setMessage('Admin login successful! Redirecting to Admin Dashboard...');
        setMessageType('success');
        setTimeout(() => navigate('/admin/panel'), 1000);
      } else {
        setMessage('User login successful! Redirecting to Home...');
        setMessageType('success');
        setTimeout(() => navigate('/'), 1000);
      }
    } catch(err) {
      console.error('Login error:', err);
      setMessage(err.response?.data?.message || 'Login failed');
      setMessageType('error');
    }
  };

  return (
    <div className="form-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input 
            type="password" 
            id="password" 
            name="password" 
            value={formData.password} 
            onChange={handleChange} 
            required 
          />
        </div>
        <button type="submit" className="submit-button">Login</button>
      </form>
      {message && <p className={`form-message ${messageType}`}>{message}</p>}

      <p className='form-switch'>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}

export default LoginPage;