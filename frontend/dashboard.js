https://library-management-system-gpkv.onrender.com/api/dashboard
async function loadDashboard() {
    try {
        const response = await fetch(API);
        const data = await response.json();

        document.getElementById("totalBooks").innerText = data.totalBooks;
        document.getElementById("availableBooks").innerText = data.availableBooks;
        document.getElementById("issuedBooks").innerText = data.issuedBooks;

        const ctx = document.getElementById("libraryChart");

        new Chart(ctx, {
            type: "doughnut",
            data: {
                labels: [
                    "Total Books",
                    "Available Books",
                    "Issued Books"
                ],
                datasets: [{
                    data: [
                        data.totalBooks,
                        data.availableBooks,
                        data.issuedBooks
                    ],
                    backgroundColor: [
                        "#2563eb",
                        "#16a34a",
                        "#ea580c"
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        });

    } catch (error) {
        console.error(error);
    }
}

loadDashboard();