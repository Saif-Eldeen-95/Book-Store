import { Link, NavLink } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function StoreNavbar() {
  const { count } = useCart();
  return (
    <header className="store-header">
      <div className="container nav-inner">
        <Link to="/" className="brand-mark"><span className="brand-icon">B</span><span>BOOK<span className="brand-light">HAVEN</span><small>THE ART OF READING</small></span></Link>
        <nav className="main-nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/catalog">Books</NavLink>
          <a href="/#about">Our Story</a>
        </nav>
        <div className="nav-actions">
          <Link to="/login" className="account-link">Sign in</Link>
          <Link to="/cart" className="cart-link" aria-label="Shopping cart"><span>Bag</span><b>{count}</b></Link>
        </div>
      </div>
    </header>
  );
}
