export type BookCategory = "Science" | "Art" | "Religion" | "History" | "Geography";

export interface Book {
  isbn: string;
  title: string;
  pubId: number;
  publisher: string;
  publicationYear: number;
  sellingPrice: number;
  category: BookCategory;
  stockQuantity: number;
  threshold: number;
  authors: string[];
  cover: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}
