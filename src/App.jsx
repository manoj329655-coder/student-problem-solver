import AuthorityDashboard from "./pages/AuthorityDashboard";
import SubmitProblem from "./pages/SubmitProblem";
import Dashboard from "./pages/Dashboard";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
  path="/authority-dashboard"
  element={<AuthorityDashboard />}
/>
        <Route
  path="/submit-problem"
  element={<SubmitProblem />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
