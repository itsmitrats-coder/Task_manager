import React, { useState, useEffect } from "react";
import "./main.css";

import Header from "./components/Header";
import Flash from "./components/Flash";

import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import CreateTask from "./pages/CreateTask";
import Analytics from "./pages/Analytics";

import sampleTasks from "./utils/sampleTasks";

export default function App() {
  const [page, setPage] = useState(localStorage.getItem("page") || "login");
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) || sampleTasks());
  const [flash, setFlash] = useState(null);

  useEffect(() => localStorage.setItem("page", page), [page]);
  useEffect(() => localStorage.setItem("user", JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem("tasks", JSON.stringify(tasks)), [tasks]);

  function login(name) {
    setUser({ name });
    setFlash({ type: "success", text: `Welcome ${name}` });
    setTimeout(() => setFlash(null), 2000);
    setPage("dashboard");
  }

  function addTask(data) {
    setTasks((t) => [{ ...data, id: Date.now() }, ...t]);
    setPage("dashboard");
  }

  return (
    <div className="app-container">
      <Header user={user} onNav={setPage} />

      {page === "login" && <LoginPage onLogin={login} />}
      {page === "dashboard" && <Dashboard tasks={tasks} setPage={setPage} setTasks={setTasks} />}
      {page === "create" && <CreateTask onAdd={addTask} setPage={setPage} />}
      {page === "analytics" && <Analytics tasks={tasks} />}

      <Flash message={flash} />
    </div>
  );
}
