import React from "react";
import "../main.css";

export default function Analytics({ tasks }) {
  const done = tasks.filter((t) => t.completed).length;
  const total = tasks.length;

  return (
    <div>
      <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>Task Insights 📊</h2>

      <div className="analytics-box">
        <div className="analytics-card">
          <h3 style={{ fontSize: "32px" }}>{total}</h3>
          <p>Total Tasks</p>
        </div>

        <div className="analytics-card">
          <h3 style={{ fontSize: "32px" }}>{done}</h3>
          <p>Completed</p>
        </div>
      </div>
    </div>
  );
}
