// axiosCalls.js
const axios = require("axios");
const baseURL = "http://localhost:3000";

// ----- TASK 10: Get all books (async/await) -----
async function getAllBooks() {
  const res = await axios.get(`${baseURL}/books`);
  console.log("All Books:", res.data);
}

// ----- TASK 11: Search by ISBN (Promises) -----
function getBookByISBN(isbn) {
  axios.get(`${baseURL}/books/${isbn}`).then((res) => {
    console.log("Book by ISBN:", res.data);
  });
}

// ----- TASK 12: Search by Author -----
async function getBooksByAuthor(author) {
  const res = await axios.get(`${baseURL}/books/author/${author}`);
  console.log("Books by Author:", res.data);
}

// ----- TASK 13: Search by Title -----
async function getBooksByTitle(title) {
  const res = await axios.get(`${baseURL}/books/title/${title}`);
  console.log("Books by Title:", res.data);
}

// Run examples
getAllBooks();
getBookByISBN("1234");
getBooksByAuthor("Author A");
getBooksByTitle("Book Two");
