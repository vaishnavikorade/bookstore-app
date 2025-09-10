import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './BookDetailsPage.css';

function BookDetailsPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/books/${id}`);
        setBook(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch book details.');
        setLoading(false);
        console.error(err);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <div>Loading book details...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!book) return <div>Book not found.</div>;

  return (
    <div className="book-details-page">
      <div className="book-details-card">
        <img src={`http://localhost:5000/uploads/${book.image_url}`} alt={book.title} className="book-image" />
        <div className="book-info">
          <h2>{book.title}</h2>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Genre:</strong> {book.genre}</p>
          <p><strong>Price:</strong> {book.price}</p>
          <p><strong>Stock:</strong> {book.stock}</p>
          {/* Add a button to add to cart or buy (future feature) */}
          <Link to="/" className="back-button">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default BookDetailsPage;