import SectionCard from "./SectionCard";
import "../styles/SectionGrid.css";

export default function SectionGrid({ basePath, sections }) {
  return (
    <div className="section-grid">
      {sections.map((item) => (
        <SectionCard
          key={item.id}
          to={`${basePath}/${item.id}`}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
}
