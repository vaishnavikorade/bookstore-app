const Book = require('../models/bookModel');


exports.getBooks = async (req, res) => {
  try {
    const books = await Book.getAllBooks();
    res.json(books);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};


exports.getBookById = async (req, res) => {
  try {
    const book = await Book.getBookById(req.params.id);
    if (!book) {
      return res.status(404).json({ msg: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};


exports.createBook = async (req, res) => {
  const { title, author, genre, price, stock, imageUrl } = req.body;
  try {
    const newBookId = await Book.createBook(title, author, genre, price, stock, imageUrl);
    res.status(201).json({ msg: 'Book created successfully', id: newBookId });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};


exports.updateBook = async (req, res) => {
  const { title, author, genre, price, stock, imageUrl } = req.body;
  try {
    const affectedRows = await Book.updateBook(req.params.id, title, author, genre, price, stock, imageUrl);
    if (affectedRows === 0) {
      return res.status(404).json({ msg: 'Book not found' });
    }
    res.json({ msg: 'Book updated successfully' });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};


exports.deleteBook = async (req, res) => {
  try {
    const affectedRows = await Book.deleteBook(req.params.id);
    if (affectedRows === 0) {
      return res.status(404).json({ msg: 'Book not found' });
    }
    res.json({ msg: 'Book deleted successfully' });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};