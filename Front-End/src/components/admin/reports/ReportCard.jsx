import "../../../styles/ReportCard.css";

export default function ReportCard({ title, children }) {
  return (
    <article className="report-card">
      <h2>{title}</h2>
      {children}
    </article>
  );
}
