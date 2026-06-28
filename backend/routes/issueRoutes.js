const express = require("express");
const router = express.Router();

const {
    issueBook,
    getIssuedBooks,
    returnBook
} = require("../controllers/issueController");

router.post("/issue", issueBook);
router.get("/issue", getIssuedBooks);
router.put("/return/:id", returnBook);

module.exports = router;