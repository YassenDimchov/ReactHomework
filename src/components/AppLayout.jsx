import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../auth";
import ConfirmModal from "./ConfirmModal";

export default function AppLayout() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const handleLogoutConfirmed = () => {
    setIsLogoutModalOpen(false);
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (
    <>
      <div className="app-shell">
        <header className="top-bar">
          <div>
            <h1>React Coursework</h1>
            <p className="subtitle">Signed in user: {currentUser}</p>
          </div>
          <div className="actions">
            <NavLink className="ghost-button" to="/posts">
              List
            </NavLink>
            <button
              type="button"
              className="danger-button"
              onClick={() => setIsLogoutModalOpen(true)}
            >
              Logout
            </button>
          </div>
        </header>
        <main>
          <Outlet />
        </main>
      </div>

      <ConfirmModal
        isOpen={isLogoutModalOpen}
        title="Logout"
        message="Do you want to log out from this session?"
        confirmText="Logout"
        cancelText="Stay"
        onConfirm={handleLogoutConfirmed}
        onCancel={() => setIsLogoutModalOpen(false)}
      />
    </>
  );
}
