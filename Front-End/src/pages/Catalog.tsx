import { useMemo, useState } from "react";
import BookCard from "../components/BookCard";
import { books } from "../data/books";

const categories = ["All", "Science", "Art", "Religion", "History", "Geography"] as const;

export default function Catalog() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => books.filter((book) => (category === "All" || book.category === category) && `${book.title} ${book.authors.join(" ")}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sort === "price-low" ? a.sellingPrice - b.sellingPrice : sort === "price-high" ? b.sellingPrice - a.sellingPrice : a.title.localeCompare(b.title)), [category, query, sort]);
  return <main className="catalog-page"><div className="container"><div className="catalog-heading"><span className="eyebrow">THE COMPLETE COLLECTION</span><h1>Find your next <em>chapter.</em></h1><p>Explore stories, knowledge, and ideas worth keeping.</p></div><div className="catalog-tools"><div className="category-tabs">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="catalog-filters"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search books or authors..." aria-label="Search books" /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort books"><option value="featured">Sort: Featured</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option><option value="title">Title: A to Z</option></select></div></div><div className="results-line">{filtered.length} BOOKS TO EXPLORE</div>{filtered.length ? <div className="book-grid">{filtered.map((book, index) => <BookCard key={book.isbn} book={book} index={index} />)}</div> : <div className="empty-state">No books found. Try another search.</div>}</div></main>;
}
