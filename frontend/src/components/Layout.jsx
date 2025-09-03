import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./SideBar";
import "../css/Layout.css";

const Layout = () => {
  const username = localStorage.getItem("username") || "Utilisateur";

  return (
    <div className="layout">
      <div className="sideBar">
        <Sidebar />
      </div>
      <div className="mainContent">
        <div className="welcome-header">
          <h1>Bienvenue {username}</h1>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
