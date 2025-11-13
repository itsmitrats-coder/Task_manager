
import React from "react";
import "../main.css";

export default function Header({ user, onNav }) {
  return (
    <div className="header">
      <h1 className="logo">TaskMist</h1>

      <div className="nav-buttons">
        <button onClick={() => onNav("dashboard")}>Dashboard</button>
        <button onClick={() => onNav("create")}>Create</button>
        <button onClick={() => onNav("analytics")}>Insights</button>
        <button onClick={() => onNav("login")}>Logout</button>
      </div>
    </div>
  );
}
