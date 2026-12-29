
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("studentUser") || "null"
  );

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const allComplaints = JSON.parse(
      localStorage.getItem("studentComplaints") || "[]"
    );

    setComplaints(
      allComplaints.filter(
        (item) => item.studentEmail === user.email
      )
    );
  }, [user?.email, navigate]);

  if (!user) return null;

  const pending = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const resolved = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

 const handleLogout = () => {
  localStorage.removeItem("studentUser");
  navigate("/login");
};

  return (
    <div className="dashboard">

      <nav className="dashboard-navbar">
        <h2>Student Problem Solver</h2>

        <div>
          <span>Welcome, {user.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="dashboard-content">

        <h1>Student Dashboard</h1>

        <p className="dashboard-subtitle">
          Manage your complaints and track their progress.
        </p>

        <button
          className="submit-problem-btn"
          onClick={() => navigate("/submit-problem")}
        >
          + Submit a New Problem
        </button>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h3>Total Problems</h3>
            <h2>{complaints.length}</h2>
            <p>Problems submitted</p>
          </div>

          <div className="dashboard-card">
            <h3>Pending Problems</h3>
            <h2>{pending}</h2>
            <p>Waiting for action</p>
          </div>

          <div className="dashboard-card">
            <h3>Resolved Problems</h3>
            <h2>{resolved}</h2>
            <p>Successfully resolved</p>
          </div>

        </div>

        <section className="dashboard-section">

          <h2>My Complaints</h2>

          {complaints.length === 0 ? (
            <div className="empty-state">
              <h3>No complaints submitted yet</h3>
              <p>
                Submit your first problem to get started.
              </p>
            </div>
          ) : (
            <div className="complaint-list">
              {complaints.map((item) => (
                <div className="complaint-item" key={item.id}>
                  <h3>{item.title}</h3>
                  <p>Category: {item.category}</p>
                  <p>Authority: {item.authority}</p>
                  <p>Date: {item.date}</p>
                  <span className="complaint-status">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}

        </section>

      </main>

    </div>
  );
}

export default Dashboard;
