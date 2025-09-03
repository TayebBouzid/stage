import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AuthForm from "./pages/AuthForm";
import HomePage from "./pages/HomePage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import ListeDepense from "./pages/ListeDepense";
import Profil from "./pages/Profil";

function App() {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  useEffect(() => {
    setIsAuthenticated(!!localStorage.getItem("token"));
  }, [location]);

  return (
    <>
      <Routes>
        <Route path="/" element={!isAuthenticated ? <AuthForm /> : <Layout />}>
          <Route
            index
            element={!isAuthenticated ? <AuthForm /> : <Navigate to="dashboard" />}
          />
          <Route
            path="transaction"
            element={isAuthenticated ? <ListeDepense /> : <Navigate to="/" />}
          />
          <Route
            path="dashboard"
            element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />}
          />
          <Route
            path="profil"
            element={isAuthenticated ? <Profil /> : <Navigate to="/" />}
          />
        </Route>
      </Routes>
      <ToastContainer position="top-right" autoClose={2500} />
    </>
  );
}

export default App;
