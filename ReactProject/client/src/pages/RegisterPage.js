import React, { useState } from 'react';
import { useNavigate,Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './FormPage.css';

function RegisterPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password2: '', // Confirm password
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'
  const navigate = useNavigate();
  const { register } = useAuth(); // Get register function from context

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setMessageType('');

    if (formData.password !== formData.password2) {
      setMessage('Passwords do not match');
      setMessageType('error');
      return;
    }

    const { username, email, password } = formData;
    const result = await register(username, email, password);

    if (result.success) {
      setMessage('Registration successful! Redirecting to home...');
      setMessageType('success');
      setTimeout(() => navigate('/'), 1500); 
    } else {
      setMessage(result.message);
      setMessageType('error');
    }
  };

  return (
    <div className="form-page">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="password2">Confirm Password:</label>
          <input type="password" id="password2" name="password2" value={formData.password2} onChange={handleChange} required />
        </div>
        <button type="submit" className="submit-button">Register</button>
      </form>
      {message && <p className={`form-message ${messageType}`}>{message}</p>}

       <p className="Form-switch">
         Already have an account?<Link to="/login">Login here</Link>
      </p>
    </div>
  );
}

export default RegisterPage;