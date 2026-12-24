import { Link } from "react-router-dom";
import "../styles/SectionCard.css";

export default function SectionCard({ to, title, description }) {
  return (
    <Link to={to} className="section-card">
      <h2>{title}</h2>
      <p>{description}</p>
    </Link>
  );
}
