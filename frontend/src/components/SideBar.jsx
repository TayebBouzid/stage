import React from "react";
import { NavLink } from "react-router-dom";
import "../css/Sidebar.css";

const Sidebar = () => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.location.href = "/";
  };

  return (
    <div className="sidebar">
      <div>
        <div className="sidebar-logo">
          Budget<span className="logo-highlight">Zen</span>
        </div>
        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Tableau de bord
          </NavLink>
          <NavLink
            to="/transaction"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Liste des Dépense
          </NavLink>
        </nav>
      </div>
      <div>
        <nav className="sidebar-nav">
          <NavLink
            to="/profil"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Profil
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            Déconnexion
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
