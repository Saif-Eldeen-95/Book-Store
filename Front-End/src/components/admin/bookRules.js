export const EMPTY_BOOK = {
  isbn: "", title: "", authors: "", publisherId: "", year: "", price: "", category: "", stock: "", threshold: "10",
};

const isCount = (value) => /^\d+$/.test(value);

// Same rules as the constraints on the `book` table.
export function validateBook(v) {
  const errors = {};
  const year = Number(v.year);
  if (!/^(\d{9}[\dX]|\d{13})$/.test(v.isbn.trim())) errors.isbn = "ISBN must be 10 or 13 characters.";
  if (!v.title.trim()) errors.title = "Title is required.";
  if (!v.authors.split(",").some((name) => name.trim())) errors.authors = "At least one author.";
  if (!v.publisherId) errors.publisherId = "Choose a publisher.";
  if (!v.category) errors.category = "Choose a category.";
  if (!Number.isInteger(year) || year < 1850 || year > 2026) errors.year = "Year between 1850 and 2026.";
  if (!(Number(v.price) > 0)) errors.price = "Price must be more than 0.";
  if (!isCount(v.stock)) errors.stock = "Quantity can't be negative.";
  if (!isCount(v.threshold)) errors.threshold = "Threshold can't be negative.";
  return errors;
}

export const toBook = (v) => ({
  isbn: v.isbn.trim(),
  title: v.title.trim(),
  authors: v.authors.split(",").map((name) => name.trim()).filter(Boolean),
  publisherId: Number(v.publisherId),
  year: Number(v.year),
  price: Number(v.price),
  category: v.category,
  stock: Number(v.stock),
  threshold: Number(v.threshold),
});

export const toValues = (book) => ({
  isbn: book.isbn,
  title: book.title,
  authors: book.authors.join(", "),
  publisherId: String(book.publisherId),
  year: String(book.year),
  price: String(book.price),
  category: book.category,
  stock: String(book.stock),
  threshold: String(book.threshold),
});
