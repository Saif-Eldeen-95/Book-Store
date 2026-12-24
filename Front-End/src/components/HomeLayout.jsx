import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import SectionGrid from "./SectionGrid";
import SectionPanel from "./SectionPanel";
import "../styles/HomeLayout.css";

export default function HomeLayout({ title, basePath, sections, user, onLogout }) {
  const { section } = useParams();
  const active = sections.find((item) => item.id === section);
  const name = user?.fname ?? user?.first_name ?? user?.username;

  return (
    <div className="home">
      <Navbar basePath={basePath} sections={sections} onLogout={onLogout} />

      <main className="home-main">
        {active ? (
          <SectionPanel title={active.title} description={active.description} />
        ) : (
          <>
            <h1>{title}</h1>
            <p className="home-welcome">Welcome{name ? `, ${name}` : ""}!</p>
            <SectionGrid basePath={basePath} sections={sections} />
          </>
        )}
      </main>
    </div>
  );
}
