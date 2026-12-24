import "../styles/SectionPanel.css";

export default function SectionPanel({ title, description, children }) {
  return (
    <section className="section-panel">
      <h1>{title}</h1>
      <p className="section-panel-note">{description}</p>
      {children}
    </section>
  );
}
