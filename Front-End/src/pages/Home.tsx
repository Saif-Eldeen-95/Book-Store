import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";
import { books } from "../data/books";

export default function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><i /> A WORLD BETWEEN THE COVERS</span>
            <h1>Stories that<br /><em>stay with you.</em></h1>
            <p>Find your next favourite read. Thoughtfully selected books for curious minds, quiet moments, and big ideas.</p>
            <div className="hero-actions"><Link to="/catalog" className="btn-primary-custom">Explore the collection <span>↗</span></Link><a href="#featured" className="text-link">Discover our picks <span>↓</span></a></div>
            <div className="hero-note"><div className="avatar-stack"><span>R</span><span>M</span><span>A</span></div><span><strong>For the love of reading.</strong><br />A little something for every reader.</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-book hero-book-back"><span>THE<br />CREATIVE<br />MIND</span><small>IDEAS THAT SHAPE US</small></div>
            <div className="hero-book hero-book-front"><span>THE<br /><em>ART</em> OF<br />SLOW LIVING</span><small>MAKE ROOM FOR WONDER</small></div>
            <div className="hero-stamp">EST.<br /><b>2026</b></div>
            <p className="art-caption">YOUR NEXT CHAPTER<br />STARTS HERE.</p>
          </div>
        </div>
        <div className="hero-bottom container"><span>INDEPENDENTLY CURATED</span><span>BOOKS FOR EVERY PERSPECTIVE</span><span>MADE FOR THE CURIOUS</span></div>
      </section>
      <section className="featured-section" id="featured">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">THE BOOKSHELF</span><h2>Picked with <em>purpose.</em></h2></div><Link to="/catalog" className="view-all">View all books <span>↗</span></Link></div>
          <div className="book-grid">{books.slice(0, 4).map((book, index) => <BookCard key={book.isbn} book={book} index={index} />)}</div>
        </div>
      </section>
      <section className="story-strip" id="about"><div className="container story-inner"><span className="eyebrow">MORE THAN JUST BOOKS</span><h2>Good books open doors.<br /><em>We help you find the right one.</em></h2><Link to="/catalog" className="text-link">Find your next read ↗</Link></div></section>
    </main>
  );
}
