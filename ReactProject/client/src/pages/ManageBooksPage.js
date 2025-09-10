// client/src/pages/ManageBooksPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageBooksPage = () => {
    const [books, setBooks] = useState([]);
    const [formData, setFormData] = useState({ title: '', author: '', price: '', description: '', imageUrl: '' });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        const token = localStorage.getItem('token');
        const config = { headers: { 'x-auth-token': token } };
        try {
            const res = await axios.get('/api/books', config); // Assuming you have a route to get all books
            setBooks(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        const config = { headers: { 'x-auth-token': token } };

        try {
            if (editingId) {
                // Update book
                await axios.put(`/api/admin/books/${editingId}`, formData, config);
                setEditingId(null);
            } else {
                // Add new book
                await axios.post('/api/admin/books', formData, config);
            }
            setFormData({ title: '', author: '', price: '', description: '', imageUrl: '' });
            fetchBooks();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (book) => {
        setFormData({ title: book.title, author: book.author, price: book.price, description: book.description, imageUrl: book.imageUrl });
        setEditingId(book._id);
    };

    const handleDelete = async (id) => {
        const token = localStorage.getItem('token');
        const config = { headers: { 'x-auth-token': token } };
        try {
            await axios.delete(`/api/admin/books/${id}`, config);
            fetchBooks();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="manage-books-container">
            <h3>{editingId ? 'Edit Book' : 'Add New Book'}</h3>
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" value={formData.title} onChange={handleFormChange} placeholder="Title" required />
                <input type="text" name="author" value={formData.author} onChange={handleFormChange} placeholder="Author" required />
                <input type="number" name="price" value={formData.price} onChange={handleFormChange} placeholder="Price" required />
                <textarea name="description" value={formData.description} onChange={handleFormChange} placeholder="Description"></textarea>
                <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleFormChange} placeholder="Image URL" />
                <button type="submit">{editingId ? 'Update Book' : 'Add Book'}</button>
            </form>
            
            <h3>Book List</h3>
            <div className="book-list">
                {books.map(book => (
                    <div key={book._id} className="book-item">
                        <span>{book.title} by {book.author}</span>
                        <button onClick={() => handleEdit(book)}>Edit</button>
                        <button onClick={() => handleDelete(book._id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageBooksPage;