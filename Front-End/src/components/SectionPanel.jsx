import "../styles/SectionPanel.css";

export default function SectionPanel({ title, description }) {
  return (
    <section className="section-panel">
      <h1>{title}</h1>
      <p>{description}</p>
      {/* TODO: render the real component for this section */}
      <p className="section-panel-note">Coming soon.</p>
    </section>
  );
}
