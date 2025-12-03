document.addEventListener("DOMContentLoaded", async () => {
    const bookList = document.getElementById("book-list");
    const bookDetails = document.getElementById("book-details");

    // If on the main page, fetch and display books
    if (bookList) {
        const response = await fetch("/api/books");
        const books = await response.json();

        books.forEach(book => {
            const div = document.createElement("div");
            div.classList.add("book");
            div.innerHTML = `
                <img src="${book.cover}" alt="${book.title}">
                <h2>${book.title}</h2>
                <a href="book.html?id=${book.id}">View Details</a>
            `;
            bookList.appendChild(div);
        });
    }

    // If on the book details page, fetch and display details
    if (bookDetails) {
        const params = new URLSearchParams(window.location.search);
        const bookId = params.get("id");

        if (bookId) {
            const response = await fetch(`/api/books/${bookId}`);
            const book = await response.json();

            if (book.title) {
                bookDetails.innerHTML = `
                    <img src="${book.cover}" alt="${book.title}">
                    <h2>${book.title}</h2>
                    <p><strong>Author:</strong> ${book.author}</p>
                    <p><strong>Genre:</strong> ${book.genre}</p>
                    <p><strong>Price:</strong> ${book.price}</p>
                `;
            } else {
                bookDetails.innerHTML = `<p>Book not found.</p>`;
            }
        }
    }
});
