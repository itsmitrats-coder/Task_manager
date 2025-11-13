import React, { useState } from "react";
import "../main.css";
import DecorativeCard from "../components/DecorativeCard";

export default function LoginPage({ onLogin }) {
  const [name, setName] = useState("");

  return (
    <div>
      <div className="login-box">
        <h2 className="login-title">Welcome Back ✨</h2>

        <input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="login-btn" onClick={() => onLogin(name)}>
          Login
        </button>
      </div>

      <DecorativeCard />
    </div>
  );
}
