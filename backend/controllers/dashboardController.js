const Book = require("../models/Book");
const Issue = require("../models/Issue");

const getDashboard = async (req, res) => {
    try {
        const totalBooks = await Book.countDocuments();

        const availableBooks = await Book.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: "$available" }
                }
            }
        ]);

        const issuedBooks = await Issue.countDocuments({
            status: "Issued"
        });

        res.status(200).json({
            totalBooks,
            availableBooks: availableBooks.length ? availableBooks[0].total : 0,
            issuedBooks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { getDashboard };