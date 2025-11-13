import React, { useState } from "react";
import "../main.css";

export default function CreateTask({ onAdd, setPage }) {
  const [title, setTitle] = useState("");

  return (
    <div>
      <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>Create New Task</h2>

      <input
        className="create-input"
        placeholder="Task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        className="login-btn"
        onClick={() => onAdd({ title, completed: false })}
      >
        Add Task
      </button>
    </div>
  );
}
