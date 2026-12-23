import { Link, useParams } from "react-router-dom";
import { books } from "../data/books";
import { useCart } from "../contexts/CartContext";

export default function BookDetails() {
  const { isbn } = useParams();
  const book = books.find((item) => item.isbn === isbn);
  const { addItem } = useCart();
  if (!book) return <main className="simple-page container"><h1>Book not found.</h1><Link to="/catalog">Back to collection</Link></main>;
  return <main className="simple-page"><div className="container detail-layout"><div className={`detail-cover book-cover cover-${book.cover}`}><span className="cover-kicker">{book.category}</span><span className="cover-title">{book.title}</span><span className="cover-author">{book.authors.join(", ")}</span><span className="cover-spine" /></div><div className="detail-copy"><span className="eyebrow">{book.category.toUpperCase()} / BOOK DETAILS</span><h1>{book.title}</h1><p className="detail-author">By {book.authors.join(", ")}</p><p className="detail-price">EGP {book.sellingPrice.toLocaleString("en-EG")}</p><p className="detail-description">A thoughtful addition to your personal library. Discover the ideas and perspectives within this carefully selected title.</p><div className="detail-facts"><div><span>Publisher</span><strong>{book.publisher}</strong></div><div><span>Publication year</span><strong>{book.publicationYear}</strong></div><div><span>ISBN</span><strong>{book.isbn}</strong></div><div><span>Availability</span><strong>{book.stockQuantity > 0 ? `${book.stockQuantity} in stock` : "Out of stock"}</strong></div></div><button className="btn-primary-custom" disabled={book.stockQuantity === 0} onClick={() => addItem(book)}>Add to bag ↗</button><p><Link to="/catalog" className="continue-link">← Back to collection</Link></p></div></div></main>;
}
