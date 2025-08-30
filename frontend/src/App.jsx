import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AuthForm from './pages/AuthForm';
import HomePage from './pages/HomePage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Dashboard from './pages/Dashboard';

function App() {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    setIsAuthenticated(!!localStorage.getItem('token'));
  }, [location]);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={!isAuthenticated ? <AuthForm /> : <Navigate to="/home" />}
        />
        <Route
          path="/home"
          element={isAuthenticated ? <HomePage /> : <Navigate to="/" />}
        />
        <Route 
          path="/dashboard"
          element= {<Dashboard />}
        />
      </Routes>
      <ToastContainer position="top-right" autoClose={2500} />
    </>
  );
}

export default App;
