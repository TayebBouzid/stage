import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/AuthForm.css";
import { useNavigate } from "react-router-dom";

function AuthForm() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  useEffect(() => {
    document.body.classList.add("AuthForm");
    return () => {
      document.body.classList.remove("AuthForm");
    };
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/"); 
    }
  }, []);

  const handleLogin = async () => {
    try {
      const response = await axios.post("http://localhost:3000/auth/login", {
        email: formData.email,
        password: formData.password,
      });
      localStorage.setItem("token", response.data.access_token);
      // store username returned by server if provided
      if (response.data.username) {
        localStorage.setItem("username", response.data.username);
      }
      alert("Login successful!");
      navigate("/");
    } catch (error) {
      alert("Login failed");
      console.error(error);
    }
  };

  const handleSignup = async () => {
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await axios.post("http://localhost:3000/auth/signup", {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      alert("Signup successful!");
      setIsLogin(true);
    } catch (error) {
      alert("Signup failed");
      console.error(error);
    }
  };

  return (
    <div className="background">
      <div className="logo">Budget<span className="zen">Zen</span></div>
      <div className="container">
        <div className="form-container">
          <div className="form-toggle">
            <button className={isLogin ? "active" : ""} onClick={() => setIsLogin(true)}>Login</button>
            <button className={!isLogin ? "active" : ""} onClick={() => setIsLogin(false)}>SignUp</button>
          </div>

          {isLogin ? (
            <div className="form">
              <h2>Login Form</h2>
              
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button onClick={handleLogin}>Login</button>
              <p>Not a Member? <a href="#" onClick={() => setIsLogin(false)}>Signup now</a></p>
            </div>
          ) : (
            <div className="form">
              <h2>SignUp Form</h2>
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <input
                type="text"
                placeholder="UserName"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              />
              <button onClick={handleSignup}>SignUp</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthForm;
