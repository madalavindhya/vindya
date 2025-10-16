// server.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON data from request body
app.use(express.json());

// In-memory array to store books
let books = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" }
];

// ----- ROUTES -----

// Root route
app.get('/', (req, res) => {
  res.send('Welcome to the Book API!');
});

// READ all books
app.get('/books', (req, res) => {
  res.json(books);
});

// READ single book by ID
app.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(book);
});

// CREATE a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ message: "Title and author are required" });
  }

  const newBook = {
    id: books.length + 1,
    title,
    author
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
