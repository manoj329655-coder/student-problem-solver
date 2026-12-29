
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!name.trim() || !cleanEmail || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Get all registered students
    const students = JSON.parse(
      localStorage.getItem("studentUsers") || "[]"
    );

    // Check whether email already exists
    const existingStudent = students.find(
      (student) => student.email === cleanEmail
    );

    if (existingStudent) {
      alert("This email is already registered. Please login.");
      return;
    }

    // Create new student account
    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      email: cleanEmail,
      password: password
    };

    // Add new student without deleting previous accounts
    students.push(newStudent);

    localStorage.setItem(
      "studentUsers",
      JSON.stringify(students)
    );

    alert("Registration successful! Please login.");

    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h1>Create Account</h1>
        <p>Join Student Problem Solver</p>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit">Register</button>

        </form>

        <p className="auth-link">
          Already have an account?{" "}
          <Link to="/login">Login here</Link>
        </p>

        <Link to="/" className="back-home">
          Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Register;
