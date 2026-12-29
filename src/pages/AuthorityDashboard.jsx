
import React, { useEffect, useState } from "react";
import "./Authority.css";

function AuthorityDashboard() {
  const [authority, setAuthority] = useState("Faculty");
  const [complaints, setComplaints] = useState([]);

  const authorities = [
    "Faculty",
    "Class Coordinator",
    "HOD",
    "Dean",
    "Director"
  ];

  const loadComplaints = () => {
    const data = JSON.parse(
      localStorage.getItem("studentComplaints") || "[]"
    );
    setComplaints(data);
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const updateStatus = (id, newStatus) => {
    const updated = complaints.map((item) =>
      item.id === id
        ? { ...item, status: newStatus }
        : item
    );

    localStorage.setItem(
      "studentComplaints",
      JSON.stringify(updated)
    );

    setComplaints(updated);
  };

  const assignedComplaints = complaints.filter(
    (item) => item.authority === authority
  );

  const pending = assignedComplaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const resolved = assignedComplaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  return (
    <div className="authority-page">

      <nav className="authority-navbar">
        <h2>Student Problem Solver</h2>
        <span>Authority Portal</span>
      </nav>

      <main className="authority-content">

        <h1>Authority Dashboard</h1>

        <p>
          Review student complaints and manage their progress.
        </p>

        <div className="authority-selector">
          <label>Select Your Authority</label>

          <select
            value={authority}
            onChange={(e) => setAuthority(e.target.value)}
          >
            {authorities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="authority-stats">

          <div className="authority-stat">
            <h3>Total Complaints</h3>
            <h2>{assignedComplaints.length}</h2>
          </div>

          <div className="authority-stat">
            <h3>Pending</h3>
            <h2>{pending}</h2>
          </div>

          <div className="authority-stat">
            <h3>Resolved</h3>
            <h2>{resolved}</h2>
          </div>

        </div>

        <section className="authority-complaints">

          <h2>Assigned Complaints</h2>

          {assignedComplaints.length === 0 ? (
            <div className="no-complaints">
              <h3>No complaints available</h3>
              <p>
                There are currently no complaints assigned
                to {authority}.
              </p>
            </div>
          ) : (

            assignedComplaints.map((item) => (

              <div className="authority-complaint" key={item.id}>

                <h3>{item.title}</h3>

                <p>
                  <strong>Category:</strong> {item.category}
                </p>

                <p>
                  <strong>Student Email:</strong> {item.studentEmail}
                </p>

                <p>
                  <strong>Description:</strong> {item.description}
                </p>

                <p>
                  <strong>Date:</strong> {item.date}
                </p>

                <p>
                  <strong>Current Status:</strong> {item.status}
                </p>

                <label>Update Complaint Status</label>

                <select
                  value={item.status}
                  onChange={(e) =>
                    updateStatus(item.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

              </div>

            ))

          )}

        </section>

      </main>

    </div>
  );
}

export default AuthorityDashboard;
