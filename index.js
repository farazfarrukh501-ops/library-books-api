const express = require("express");

const app = express();

app.use(express.json());

// Sample Data
let books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear"
  },
  {
    id: 2,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki"
  }
];

// GET ALL BOOKS
app.get("/books", (req, res) => {
  res.json(books);
});

// GET SINGLE BOOK
app.get("/books/:id", (req, res) => {
  const book = books.find(
    b => b.id === parseInt(req.params.id)
  );

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  res.json(book);
});

// CREATE BOOK
app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    author: req.body.author
  };

  books.push(newBook);

  res.status(201).json(newBook);
});

// UPDATE BOOK
app.put("/books/:id", (req, res) => {
  const book = books.find(
    b => b.id === parseInt(req.params.id)
  );

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  book.title = req.body.title;
  book.author = req.body.author;

  res.json(book);
});

// DELETE BOOK
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex(
    b => b.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  books.splice(index, 1);

  res.json({
    message: "Book deleted successfully"
  });
});

// SERVER
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});