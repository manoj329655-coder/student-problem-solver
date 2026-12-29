
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Problem.css";

function SubmitProblem() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("studentUser") || "null"
  );

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [authority, setAuthority] = useState("");

  if (!user) {
    return (
      <div className="problem-page">
        <h2>Please login to submit a problem.</h2>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const newComplaint = {
      id: Date.now(),
      studentEmail: user.email,
      title,
      category,
      description,
      authority,
      status: "Pending",
      date: new Date().toLocaleDateString()
    };

    const complaints = JSON.parse(
      localStorage.getItem("studentComplaints") || "[]"
    );

    complaints.push(newComplaint);

    localStorage.setItem(
      "studentComplaints",
      JSON.stringify(complaints)
    );

    alert("Your problem has been submitted successfully!");

    navigate("/dashboard");
  };

  return (
    <div className="problem-page">

      <div className="problem-card">

        <h1>Submit Your Problem</h1>

        <p>
          Tell us about your issue. We will help direct it
          to the appropriate college authority.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Problem Title</label>
          <input
            type="text"
            placeholder="Enter your problem title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Problem Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option>Academic</option>
            <option>Infrastructure</option>
            <option>Hostel</option>
            <option>Transportation</option>
            <option>Fees</option>
            <option>Examination</option>
            <option>Other</option>
          </select>

          <label>Problem Description</label>
          <textarea
            placeholder="Explain your problem in detail..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="5"
            required
          />

          <label>Send To Authority</label>
          <select
            value={authority}
            onChange={(e) => setAuthority(e.target.value)}
            required
          >
            <option value="">Select Authority</option>
            <option>Faculty</option>
            <option>Class Coordinator</option>
            <option>HOD</option>
            <option>Dean</option>
            <option>Director</option>
          </select>

          <button type="submit">
            Submit Problem
          </button>

        </form>

        <Link to="/dashboard" className="back-link">
          Back to Dashboard
        </Link>

      </div>

    </div>
  );
}

export default SubmitProblem;
