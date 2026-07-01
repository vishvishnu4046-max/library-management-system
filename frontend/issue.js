const BOOK_API = "https://library-management-system-gpkv.onrender.com/api/books";
const ISSUE_API = "https://library-management-system-gpkv.onrender.com/api/issue";
// Load books into dropdown
async function loadBooks() {
    const response = await fetch(BOOK_API);
    const data = await response.json();

    let options = '<option value="">Select a Book</option>';

    data.books.forEach(book => {
        if (book.available > 0) {
            options += `
                <option value="${book._id}">
                    ${book.title} (${book.available} Available)
                </option>
            `;
        }
    });

    document.getElementById("bookList").innerHTML = options;
}

// Issue Book
async function issueBook() {

    const issue = {
        studentName: document.getElementById("studentName").value,
        studentId: document.getElementById("studentId").value,
        bookId: document.getElementById("bookList").value
    };

    const response = await fetch(ISSUE_API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(issue)
    });

    const data = await response.json();

    alert(data.message);

    loadBooks();
    loadIssuedBooks();

    document.getElementById("studentName").value = "";
    document.getElementById("studentId").value = "";
    document.getElementById("bookList").selectedIndex = 0;
}

// Load issued books
async function loadIssuedBooks() {

    const response = await fetch(ISSUE_API);
    const data = await response.json();

    let rows = "";

    data.issues.forEach(issue => {

        const bookTitle = issue.bookId
            ? issue.bookId.title
            : "Book Deleted";

        rows += `
        <tr>
            <td>${issue.studentName}</td>
            <td>${issue.studentId}</td>
            <td>${bookTitle}</td>
            <td>${issue.status}</td>
        </tr>
        `;
    });

    document.getElementById("issueTable").innerHTML = rows;
}

loadBooks();
loadIssuedBooks();