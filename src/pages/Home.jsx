
import React from "react";
import "./Home.css";
function Home() {
  return (
    <div className="home-container">

      <nav className="navbar">
        <h2>Student Problem Solver</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="/login">Login</a>
          <a href="/register" className="register-btn">
            Register
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>
          Raise Your Problem.<br />
          Reach the Right Authority.
        </h1>

        <p>
          A smart platform that helps students submit complaints,
          communicate with authorities and track their solutions.
        </p>

        <a href="/register" className="get-started">
          Get Started
        </a>
      </section>

      <section className="features" id="features">
        <h2>How It Works</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>01. Submit Problem</h3>
            <p>Students can easily submit their complaints online.</p>
          </div>

          <div className="feature-card">
            <h3>02. Reach Authority</h3>
            <p>Problems are directed to the appropriate authority.</p>
          </div>

          <div className="feature-card">
            <h3>03. Track Progress</h3>
            <p>Students can monitor their complaint status.</p>
          </div>

          <div className="feature-card">
            <h3>04. Get Resolution</h3>
            <p>Receive updates and solutions from responsible authorities.</p>
          </div>
        </div>
      </section>

      <footer>
        © 2026 Student Problem Solver | All Rights Reserved
      </footer>

    </div>
  );
}

export default Home;
