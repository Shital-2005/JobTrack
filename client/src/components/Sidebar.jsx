
import { LayoutDashboard, BriefcaseBusiness } from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <BriefcaseBusiness size={27} />
        <h2>JobTrack</h2>
      </div>

      <p className="menu-label">MENU</p>

      <button
        className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
        onClick={() => setActivePage("dashboard")}
      >
        <LayoutDashboard size={19} />
        Dashboard
      </button>

      <button
        className={`nav-item ${activePage === "applications" ? "active" : ""}`}
        onClick={() => setActivePage("applications")}
      >
        <BriefcaseBusiness size={19} />
        Applications
      </button>
    </aside>
  );
}

export default Sidebar;
