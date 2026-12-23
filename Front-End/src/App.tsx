import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import StoreNavbar from "./components/StoreNavbar";
import { CartProvider } from "./contexts/CartContext";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Cart from "./pages/Cart";
import BookDetails from "./pages/BookDetails";

function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><Link to="/" className="brand-mark"><span className="brand-icon">B</span><span>BOOK<span className="brand-light">HAVEN</span><small>THE ART OF READING</small></span></Link><p>For the stories that shape us.</p><span>© 2026 Bookhaven. All rights reserved.</span></div></footer>;
}

export default function App() {
  return <CartProvider><BrowserRouter><StoreNavbar /><Routes><Route path="/" element={<Home />} /><Route path="/catalog" element={<Catalog />} /><Route path="/cart" element={<Cart />} /><Route path="/book/:isbn" element={<BookDetails />} /><Route path="*" element={<main className="simple-page container"><h1>Page coming soon.</h1><Link to="/">Return home ↗</Link></main>} /></Routes><Footer /></BrowserRouter></CartProvider>;
}
