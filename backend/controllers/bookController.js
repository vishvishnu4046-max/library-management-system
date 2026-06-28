const Book = require("../models/Book");

// Add Book
const addBook = async (req, res) => {
    try {
        const { title, author, category, isbn, year, quantity } = req.body;

        const book = new Book({
            title,
            author,
            category,
            isbn,
            year,
            quantity,
            available: quantity
        });

        await book.save();

        res.status(201).json({
            message: "Book Added Successfully",
            book
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Books + Search
const getBooks = async (req, res) => {
    try {
        const search = req.query.search;

        let books;

        if (search) {
            books = await Book.find({
                $or: [
                    { title: { $regex: search, $options: "i" } },
                    { author: { $regex: search, $options: "i" } },
                    { category: { $regex: search, $options: "i" } }
                ]
            });
        } else {
            books = await Book.find();
        }

        res.status(200).json({
            total: books.length,
            books
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Book
const updateBook = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedBook = await Book.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: "Book Not Found"
            });
        }

        res.status(200).json({
            message: "Book Updated Successfully",
            book: updatedBook
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// Delete Book
const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedBook = await Book.findByIdAndDelete(id);

        if (!deletedBook) {
            return res.status(404).json({
                message: "Book Not Found"
            });
        }

        res.status(200).json({
            message: "Book Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addBook,
    getBooks,
    updateBook,
    deleteBook
};