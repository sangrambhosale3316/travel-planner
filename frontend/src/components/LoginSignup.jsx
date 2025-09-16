import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const LoginSignup = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  // Redirect if user already logged in
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) navigate("/plan-trip");
  }, [navigate]);

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post("http://localhost:8080/users/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(response.data));
      navigate("/plan-trip");
    } catch (error) {
      console.error(error);
      if (error.response) {
        alert(error.response.data);
      } else {
        alert("Server error during login.");
      }
    }
  };

  // Handle Signup
  const handleSignup = async (e) => {
    e.preventDefault();
    const fullName = e.target.fullName.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post("http://localhost:8080/users/signin", {
        fullName,
        email,
        phone,
        password,
      });

      if (response.status === 201 || response.status === 200) {
        localStorage.setItem("user", JSON.stringify(response.data));
        navigate("/plan-trip");
      } else {
        alert("Signup failed. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Server error during signup.");
    }
  };

  return (
    <main
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        backgroundImage: `url('https://plus.unsplash.com/premium_photo-1661964149725-fbf14eabd38c?q=80&w=870&auto=format&fit=crop&ixlib-rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`, // 🔹 put your image in public/images folder
        backgroundSize: "cover",
        backgroundPosition: "center",
        paddingTop: "70px",
      }}
    >
      <div
        className="card shadow-lg p-4 rounded-4 text-center"
        style={{
          maxWidth: "400px",
          width: "100%",
          background: "rgba(255, 255, 255, 0.95)", // 🔹 transparent effect like first image
        }}
      >
        <h2 className="mb-4 fw-bold text-primary">Welcome to Tripcraft</h2>

        <ul className="nav nav-pills nav-justified mb-4">
          <li className="nav-item">
            <button
              className={`nav-link ${isLogin ? "active" : ""}`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${!isLogin ? "active" : ""}`}
              onClick={() => setIsLogin(false)}
            >
              Signup
            </button>
          </li>
        </ul>

        {isLogin ? (
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Email"
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Password"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <div className="mb-3">
              <input
                type="text"
                name="fullName"
                className="form-control"
                placeholder="Full Name"
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Email"
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="text"
                name="phone"
                className="form-control"
                placeholder="Phone"
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Password"
                required
              />
            </div>
            <button type="submit" className="btn btn-success w-100">
              Signup
            </button>
          </form>
        )}

        <p className="mt-3">
          <Link to={"/"} className="text-decoration-none fw-bold text-dark">
            Back to Home
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginSignup;
