import React from "react";
import "../main.css";

export default function Dashboard({ tasks, setPage, setTasks }) 
{
  function toggle(id) 
  {
    setTasks((t) =>
      t.map((x) => (x.id === id ? { ...x, completed: !x.completed } : x))
    );
  }

  return (
    <div>
      <h2 style={{ fontSize: "28px", marginTop: "20px" }}>Your Tasks</h2>

      {tasks.map((t) => (
        <div key={t.id} className={`task-item ${t.completed ? "done" : ""}`}>
          <span>{t.title}</span>
          <button onClick={() => toggle(t.id)}>
            {t.completed ? "Undo" : "Done"}
          </button>
          <button
  onClick={() => setTasks([])}
  className="login-btn"
  style={{ marginTop: "20px" }}
>
  Clear All Tasks
</button>

        </div>
      ))}
    </div>
  );
}
