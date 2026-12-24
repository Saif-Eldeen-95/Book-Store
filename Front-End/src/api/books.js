import { mutate, query } from "./mockDb";
import { setStock } from "./helpers";

export const CATEGORIES = ["Science", "Art", "Religion", "History", "Geography"];

const withPublisher = (db, book) => ({
  ...book,
  publisher: db.publishers.find((p) => p.id === book.publisherId)?.name ?? "",
});

const contains = (text, part) => text.toLowerCase().includes(part.trim().toLowerCase());

export const getPublishers = () => query((db) => db.publishers);

export const searchBooks = (filters = {}) =>
  query((db) => {
    const { isbn = "", title = "", author = "", publisher = "", category = "", year = "", maxPrice = "" } = filters;
    return db.books
      .map((book) => withPublisher(db, book))
      .filter(
        (b) =>
          contains(b.isbn, isbn) &&
          contains(b.title, title) &&
          contains(b.authors.join(", "), author) &&
          contains(b.publisher, publisher) &&
          (!category || b.category === category) &&
          (!year || b.year === Number(year)) &&
          (!maxPrice || b.price <= Number(maxPrice))
      )
      .sort((a, b) => a.title.localeCompare(b.title));
  });

export const addBook = (book) =>
  mutate((db) => {
    if (db.books.some((b) => b.isbn === book.isbn)) throw new Error("A book with this ISBN already exists.");
    db.books.push(book);
    return book;
  });

export const updateBook = (isbn, changes) =>
  mutate((db) => {
    const book = db.books.find((b) => b.isbn === isbn);
    const { stock, isbn: _isbn, ...details } = changes;
    Object.assign(book, details);
    setStock(db, book, stock);
    return book;
  });
