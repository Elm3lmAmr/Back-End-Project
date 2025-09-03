// index.js
const express = require("express");
const bodyParser = require("body-parser");
const books = require("./booksdb.js");
const auth = require("./auth.js");

const app = express();
app.use(bodyParser.json());

// ----- TASK 1: Get all books -----
app.get("/books", (req, res) => {
  res.json(books);
});

// ----- TASK 2: Get book by ISBN -----
app.get("/books/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  res.json(books[isbn] || { error: "Book not found" });
});

// ----- TASK 3: Get all books by Author -----
app.get("/books/author/:author", (req, res) => {
  const author = req.params.author;
  let results = [];
  for (let isbn in books) {
    if (books[isbn].author === author) {
      results.push(books[isbn]);
    }
  }
  res.json(results);
});

// ----- TASK 4: Get all books by Title -----
app.get("/books/title/:title", (req, res) => {
  const title = req.params.title;
  let results = [];
  for (let isbn in books) {
    if (books[isbn].title === title) {
      results.push(books[isbn]);
    }
  }
  res.json(results);
});

// ----- TASK 5: Get book Review -----
app.get("/books/:isbn/review", (req, res) => {
  const isbn = req.params.isbn;
  res.json(books[isbn]?.reviews || { error: "No reviews found" });
});

// ----- TASK 6: Register New User -----
app.post("/register", auth.register);

// ----- TASK 7: Login as Registered User -----
app.post("/login", auth.login);

// ----- TASK 8: Add/Modify book review -----
app.put("/auth/review/:isbn", auth.verifyUser, (req, res) => {
  const isbn = req.params.isbn;
  const review = req.body.review;
  const user = req.user;
  if (books[isbn]) {
    books[isbn].reviews[user] = review;
    res.json({ message: "Review added/updated" });
  } else {
    res.status(404).json({ error: "Book not found" });
  }
});

// ----- TASK 9: Delete book review -----
app.delete("/auth/review/:isbn", auth.verifyUser, (req, res) => {
  const isbn = req.params.isbn;
  const user = req.user;
  if (books[isbn]?.reviews[user]) {
    delete books[isbn].reviews[user];
    res.json({ message: "Review deleted" });
  } else {
    res.status(404).json({ error: "Review not found" });
  }
});

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));
