import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  StickyNote,
  Sparkles,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";
import Modal from "../common/Modal";
import "./Sidebar.css";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/tasks", label: "Tasks", icon: CheckSquare },
  { to: "/dashboard/projects", label: "Projects", icon: FolderKanban },
  { to: "/dashboard/notes", label: "Notes", icon: StickyNote },
  { to: "/dashboard/ai", label: "AI Assistant", icon: Sparkles },
  { to: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <div className="logo-box">L</div>
        <span>LifeOS</span>
      </div>

      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar__footer">
        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) =>
            `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
          }
        >
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <button className="sidebar__logout" onClick={() => setShowLogoutConfirm(true)}>
          <LogOut size={19} />
          <span>Log Out</span>
        </button>
      </div>

      {/* Logout Confirmation Modal */}
      <Modal isOpen={showLogoutConfirm} onClose={() => setShowLogoutConfirm(false)}>
        <div className="logout-confirm">
          <div className="logout-confirm__icon">
            <LogOut size={24} />
          </div>
          <h2>Log out of LifeOS?</h2>
          <p>You'll need to sign in again to access your dashboard.</p>

          <div className="logout-confirm__actions">
            <button
              className="logout-confirm__cancel"
              onClick={() => setShowLogoutConfirm(false)}
            >
              Cancel
            </button>
            <button className="logout-confirm__confirm" onClick={confirmLogout}>
              Log Out
            </button>
          </div>
        </div>
      </Modal>
    </aside>
  );
};

export default Sidebar;