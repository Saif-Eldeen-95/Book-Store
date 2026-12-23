import { Link } from "react-router-dom";
import type { Book } from "../types";
import { useCart } from "../contexts/CartContext";

export default function BookCard({ book, index = 0 }: { book: Book; index?: number }) {
  const { addItem } = useCart();
  return (
    <article className="book-card">
      <Link to={`/book/${book.isbn}`} className={`book-cover cover-${book.cover}`} aria-label={`View ${book.title}`}>
        <span className="cover-kicker">{book.category}</span>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.authors.join(", ")}</span>
        <span className="cover-spine" />
      </Link>
      <div className="book-card-info">
        <div className="book-meta"><span>{book.category}</span><span>#{String(index + 1).padStart(2, "0")}</span></div>
        <Link to={`/book/${book.isbn}`} className="book-title">{book.title}</Link>
        <p className="book-author">{book.authors.join(", ")}</p>
        <div className="book-card-bottom"><strong>EGP {book.sellingPrice.toLocaleString("en-EG")}</strong><button onClick={() => addItem(book)} disabled={book.stockQuantity === 0}>{book.stockQuantity === 0 ? "Sold out" : "Add to bag +"}</button></div>
      </div>
    </article>
  );
}
