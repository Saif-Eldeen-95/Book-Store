import type { Book } from "../types";

export const books: Book[] = [
  { isbn: "9780132350884", title: "Clean Code", pubId: 1, publisher: "Prentice Hall", publicationYear: 2008, sellingPrice: 620, category: "Science", stockQuantity: 18, threshold: 5, authors: ["Robert C. Martin"], cover: "code" },
  { isbn: "9780201485677", title: "Refactoring", pubId: 1, publisher: "Addison-Wesley", publicationYear: 1999, sellingPrice: 740, category: "Science", stockQuantity: 7, threshold: 5, authors: ["Martin Fowler"], cover: "refactor" },
  { isbn: "9780141439518", title: "Pride and Prejudice", pubId: 2, publisher: "Penguin Classics", publicationYear: 2013, sellingPrice: 280, category: "Art", stockQuantity: 24, threshold: 8, authors: ["Jane Austen"], cover: "pride" },
  { isbn: "9780062301239", title: "Sapiens", pubId: 3, publisher: "Harper", publicationYear: 2011, sellingPrice: 510, category: "History", stockQuantity: 4, threshold: 10, authors: ["Yuval Noah Harari"], cover: "sapiens" },
  { isbn: "9780307474278", title: "The Lost City of Z", pubId: 4, publisher: "Vintage", publicationYear: 2009, sellingPrice: 390, category: "Geography", stockQuantity: 12, threshold: 5, authors: ["David Grann"], cover: "city" },
  { isbn: "9780062316110", title: "The Alchemist", pubId: 2, publisher: "HarperOne", publicationYear: 1988, sellingPrice: 320, category: "Art", stockQuantity: 15, threshold: 6, authors: ["Paulo Coelho"], cover: "alchemist" },
  { isbn: "9780399590504", title: "Atomic Habits", pubId: 3, publisher: "Avery", publicationYear: 2018, sellingPrice: 450, category: "Science", stockQuantity: 0, threshold: 8, authors: ["James Clear"], cover: "habits" },
  { isbn: "9780143127741", title: "Meditations", pubId: 2, publisher: "Penguin", publicationYear: 2006, sellingPrice: 260, category: "Religion", stockQuantity: 9, threshold: 4, authors: ["Marcus Aurelius"], cover: "meditations" }
];
