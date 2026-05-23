import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { User, LogOut, Menu, X, Sparkles, Settings } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const AppLayout = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => {
    setOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <nav className="navbar">
        <div className="logo">
          <Sparkles size={22} />
          aspire
        </div>

        <button className="menu-btn" onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        <div className={`nav-links ${open ? "show" : ""}`}>
          <NavLink to="/dashboard" onClick={closeMenu}>
            Dashboard
          </NavLink>

          <NavLink to="/habits" onClick={closeMenu}>
            Habits
          </NavLink>

          <div className="profile-menu">
            <button
              className="profile-button"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <div className="avatar-circle">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div className="profile-text">
                <strong>{user?.name || "User"}</strong>
                <span>{user?.email}</span>
              </div>
            </button>

            {profileOpen && (
              <div className="profile-dropdown">
                <button
                  onClick={() => {
                    closeMenu();
                    navigate("/profile");
                  }}
                >
                  <User size={17} />
                  Profile Details
                </button>

                <button
                  onClick={() => {
                    closeMenu();
                    navigate("/change-password");
                  }}
                >
                  <Settings size={17} />
                  Change Password
                </button>

                <button onClick={handleLogout}>
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {open && <div className="mobile-backdrop" onClick={closeMenu}></div>}

      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;