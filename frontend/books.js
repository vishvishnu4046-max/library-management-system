const API = "https://library-management-system-gpkv.onrender.com/api/books";
// Load All Books
async function loadBooks() {

    const response = await fetch(API);
    const data = await response.json();

    let rows = "";

    data.books.forEach(book => {

        rows += `
        <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.category}</td>
            <td>${book.isbn}</td>
            <td>${book.year}</td>
            <td>${book.quantity}</td>
            <td>${book.available}</td>

            <td>
                <button onclick="editBook(
                    '${book._id}',
                    '${book.title}',
                    '${book.author}',
                    '${book.category}',
                    '${book.isbn}',
                    '${book.year}',
                    '${book.quantity}'
                )">
                    Edit
                </button>

                <button onclick="deleteBook('${book._id}')">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("bookTable").innerHTML = rows;
}

// Search Books
async function searchBooks() {

    const keyword = document.getElementById("search").value;

    const response = await fetch(API + "?search=" + keyword);
    const data = await response.json();

    let rows = "";

    data.books.forEach(book => {

        rows += `
        <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.category}</td>
            <td>${book.isbn}</td>
            <td>${book.year}</td>
            <td>${book.quantity}</td>
            <td>${book.available}</td>

            <td>
                <button onclick="editBook(
                    '${book._id}',
                    '${book.title}',
                    '${book.author}',
                    '${book.category}',
                    '${book.isbn}',
                    '${book.year}',
                    '${book.quantity}'
                )">
                    Edit
                </button>

                <button onclick="deleteBook('${book._id}')">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("bookTable").innerHTML = rows;
}

// Add Book
async function addBook() {

    const book = {
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        category: document.getElementById("category").value,
        isbn: document.getElementById("isbn").value,
        year: Number(document.getElementById("year").value),
        quantity: Number(document.getElementById("quantity").value)
    };

    const response = await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(book)
    });

    const data = await response.json();

    alert(data.message);

    clearForm();

    loadBooks();
}

// Delete Book
async function deleteBook(id) {

    const confirmDelete = confirm("Are you sure you want to delete this book?");

    if (!confirmDelete) return;

    const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    const data = await response.json();

    alert(data.message);

    loadBooks();
}

// Edit Book
let editingId = null;

function editBook(id, title, author, category, isbn, year, quantity) {

    editingId = id;

    document.getElementById("title").value = title;
    document.getElementById("author").value = author;
    document.getElementById("category").value = category;
    document.getElementById("isbn").value = isbn;
    document.getElementById("year").value = year;
    document.getElementById("quantity").value = quantity;

    document.getElementById("addBtn").style.display = "none";
    document.getElementById("saveBtn").style.display = "inline";
}

// Update Book
async function updateBook() {

    const book = {
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        category: document.getElementById("category").value,
        isbn: document.getElementById("isbn").value,
        year: Number(document.getElementById("year").value),
        quantity: Number(document.getElementById("quantity").value)
    };

    const response = await fetch(`${API}/${editingId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(book)
    });

    const data = await response.json();

    alert(data.message);

    editingId = null;

    document.getElementById("addBtn").style.display = "inline";
    document.getElementById("saveBtn").style.display = "none";

    clearForm();

    loadBooks();
}

// Clear Form
function clearForm() {

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("category").value = "";
    document.getElementById("isbn").value = "";
    document.getElementById("year").value = "";
    document.getElementById("quantity").value = "";
}

// Load Books on Page Load
loadBooks();