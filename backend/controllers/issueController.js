const Issue = require("../models/Issue");
const Book = require("../models/Book");

// Issue Book
const issueBook = async (req, res) => {
    try {
        const { studentName, studentId, bookId } = req.body;

        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({
                message: "Book Not Found"
            });
        }

        if (book.available <= 0) {
            return res.status(400).json({
                message: "Book Not Available"
            });
        }

        book.available -= 1;
        await book.save();

        const issue = new Issue({
            studentName,
            studentId,
            bookId
        });

        await issue.save();

        res.status(201).json({
            message: "Book Issued Successfully",
            issue
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Issued Books
const getIssuedBooks = async (req, res) => {
    try {
        const issues = await Issue.find().populate("bookId");

        res.status(200).json({
            total: issues.length,
            issues
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Return Book
const returnBook = async (req, res) => {
    try {
        const { id } = req.params;

        const issue = await Issue.findById(id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue Record Not Found"
            });
        }

        if (issue.status === "Returned") {
            return res.status(400).json({
                message: "Book Already Returned"
            });
        }

        issue.status = "Returned";
        issue.returnDate = new Date();
        await issue.save();

        const book = await Book.findById(issue.bookId);

        if (book) {
            book.available += 1;
            await book.save();
        }

        res.status(200).json({
            message: "Book Returned Successfully",
            issue
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    issueBook,
    getIssuedBooks,
    returnBook
};