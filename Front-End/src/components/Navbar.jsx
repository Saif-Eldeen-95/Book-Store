import { Link, NavLink } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar({ basePath, sections, onLogout }) {
  return (
    <header className="navbar">
      <Link to={basePath} className="navbar-brand">
        Book Store
      </Link>

      <nav className="navbar-links">
        {sections.map((item) => (
          <NavLink key={item.id} to={`${basePath}/${item.id}`} className="navbar-link">
            {item.title}
          </NavLink>
        ))}
      </nav>

      <button type="button" className="navbar-logout" onClick={onLogout}>
        Logout
      </button>
    </header>
  );
}
