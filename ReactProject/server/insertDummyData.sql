-- Users
INSERT INTO users (username, email, password, role) VALUES
('john_doe', 'john@example.com', '$2a$10$dummyhash', 'user'),
('jane_smith', 'jane@example.com', '$2a$10$dummyhash', 'user');

-- Books
INSERT INTO books (title, author, genre, price, stock, image_url) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', 'Classic', 12.99, 10, 'gatsby.jpg'),
('Harry Potter', 'J.K. Rowling', 'Fantasy', 15.99, 20, 'harrypotter.jpeg'),
('Wings of Fire', 'A.P.J. Abdul Kalam', 'Biography', 10.99, 5, 'wingsoffire.webp');

-- Cart Items
INSERT INTO cart_items (user_id, book_id, quantity) VALUES
(2, 1, 1), -- john_doe has 1 copy of The Great Gatsby
(3, 2, 2); -- jane_smith has 2 copies of Harry Potter

-- Orders
INSERT INTO orders (user_id, name, address, city, state, country, pincode, card_number, expiry_date, cvv, total_amount) VALUES
(2, 'John Doe', '123 Main St', 'New York', 'NY', 'USA', '10001', '4111111111111111', '12/27', '123', 28.98),
(3, 'Jane Smith', '456 Elm St', 'Los Angeles', 'CA', 'USA', '90001', '4222222222222', '11/26', '456', 31.98);

-- Order Items
INSERT INTO order_items (order_id, book_id, quantity) VALUES
(1, 1, 1), -- Order 1: 1 copy of The Great Gatsby
(2, 2, 2); -- Order 2: 2 copies of Harry Potter