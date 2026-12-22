
import { Bell } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div>
        <h2>Overview</h2>
        <p>Track your job search progress</p>
      </div>

      <div className="navbar-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>
        <div className="avatar">JT</div>
      </div>
    </header>
  );
}

export default Navbar;
