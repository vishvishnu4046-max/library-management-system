console.log("Script Loaded");
const API = "http://localhost:9000/api/dashboard";

async function loadDashboard() {

    const response = await fetch(API);

    const data = await response.json();

    document.getElementById("totalBooks").innerText = data.totalBooks;

    document.getElementById("availableBooks").innerText = data.availableBooks;

    document.getElementById("issuedBooks").innerText = data.issuedBooks;

}

loadDashboard();