const Book = require("../models/Book");

exports.getPublishers = async (req, res) => {
    try {
        const publishers = await Book.getPublishers();
        res.json(publishers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.searchBooks = async (req, res) => {
    try {
        const books = await Book.searchBooks(req.query);
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addBook = async (req, res) => {
    try {
        const book = req.body;

        if (
            !book.isbn ||
            !book.title ||
            !book.publisherId ||
            !book.year ||
            !book.price ||
            !book.category
        ) {
            return res.status(400).json({
                message: "Please provide all required book details."
            });
        }

        const newBook = await Book.addBook(book);

        res.status(201).json(newBook);
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "A book with this ISBN already exists."
            });
        }

        res.status(400).json({ message: error.message });
    }
};

exports.updateBook = async (req, res) => {
    try {
        const updatedBook = await Book.updateBook(
            req.params.isbn,
            req.body
        );

        res.json(updatedBook);
    } catch (error) {
        if (error.message === "Book not found.") {
            return res.status(404).json({
                message: error.message
            });
        }

        res.status(400).json({ message: error.message });
    }
};
