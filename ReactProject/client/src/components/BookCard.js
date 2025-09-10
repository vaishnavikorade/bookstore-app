import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // Import cart context
import './BookCard.css';

function BookCard({ book }) {
  const { addToCart } = useCart();
  const [message, setMessage] = React.useState('');
  const [messageType, setMessageType] = React.useState('');

  const handleAddToCart = async () => {
    setMessage('');
    setMessageType('');
    const result = await addToCart(book.id, 1);
    if (result.success) {
      setMessage(result.message);
      setMessageType('success');
    } else {
      setMessage(result.message);
      setMessageType('error');
    }
    setTimeout(() => setMessage(''), 2000); // Clear message after 2 seconds
  };

  return (
    <div className="book-card">
      <Link to={`/books/${book.id}`}>
        <img src={`http://localhost:5000/uploads/${book.image_url}`} alt={book.title} className="book-card-image" />
      </Link>
      <div className="book-card-info">
        <h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3>
        <p>by {book.author}</p>
        <p>{book.price}</p>
        <button onClick={handleAddToCart} className="add-to-cart-button">Add to Cart</button>
        {message && (
            <p className={`book-card-message ${messageType}`}>{message}</p>
        )}
      </div>
    </div>
  );
}

export default BookCard;