const express = require("express");
const router = express.Router();

const {
    addBook,
    getBooks,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

router.delete("/books/:id", deleteBook);

router.post("/books", addBook);

router.get("/books", getBooks);

router.put("/books/:id", updateBook);

router.delete("/books/:id", deleteBook);

module.exports = router;