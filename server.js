const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.static(__dirname)); // Serve static files

// Sample Book Data
const books = [
    { id: 1, title: "1984", author: "George Orwell", genre: "Dystopian", price: "$9.99", cover: "/images/1984.jpg" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction", price: "$7.99", cover: "/images/Mockingbird.jpg" },
    { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", price: "$10.99", cover: "/images/GreatGatby.jpg" },
    { id: 4, title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", price: "$12.99", cover: "/images/Hobbit.jpg" },
    { id: 5, title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", price: "$6.99", cover: "/images/Pride.jpg" }
];

// API to get all books
app.get("/api/books", (req, res) => {
    res.json(books);
});

// API to get book details by ID
app.get("/api/books/:id", (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ message: "Book not found" });
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
