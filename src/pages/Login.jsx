
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    // Get all registered students
    const students = JSON.parse(
      localStorage.getItem("studentUsers") || "[]"
    );

    // Find matching account
    const user = students.find(
      (student) =>
        student.email === cleanEmail &&
        student.password === password
    );

    if (!user) {
      alert("Invalid email or password. Please register first.");
      return;
    }

    // Save only the active login session
    const loggedInUser = {
      id: user.id,
      name: user.name,
      email: user.email
    };

    localStorage.setItem(
      "studentUser",
      JSON.stringify(loggedInUser)
    );

    alert("Login successful!");

    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h1>Welcome Back!</h1>
        <p>Login to your Student Problem Solver account</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

        </form>

        <p className="auth-link">
          Don't have an account?{" "}
          <Link to="/register">Register here</Link>
        </p>

        <Link to="/" className="back-home">
          Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Login;
