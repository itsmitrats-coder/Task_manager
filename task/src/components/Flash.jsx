import React from "react";
import "../main.css";

export default function Flash({ message }) {
  if (!message) return null;

  return (
    <div className="flash">
      {message.text}
    </div>
  );
}
