const ISSUE_API = "https://library-management-system-gpkv.onrender.com/api/issue";
const RETURN_API = "https://library-management-system-gpkv.onrender.com/api/return";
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

            <td>
                <span class="${
                    issue.status === "Issued"
                    ? "badge issued"
                    : "badge returned"
                }">
                    ${issue.status}
                </span>
            </td>

            <td>

                ${
                    issue.status === "Issued"

                    ? `<button onclick="returnBook('${issue._id}')">
                        📥 Return
                       </button>`

                    : "✔ Returned"

                }

            </td>

        </tr>
        `;

    });

    document.getElementById("returnTable").innerHTML = rows;

}

async function returnBook(id){

    const response = await fetch(`${RETURN_API}/${id}`,{
        method:"PUT"
    });

    const data = await response.json();

    alert(data.message);

    loadIssuedBooks();

}

loadIssuedBooks();