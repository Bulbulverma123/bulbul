// src/App.jsx

import { useState } from "react";

function App() {
  // abhi state nahi, sirf simple UI
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "sans-serif",
        backgroundColor: "#f5f5f5",
      }}
    >
      <h1>Task Manager</h1>
      <p>Yahan hum apne daily tasks manage karenge.</p>
    </div>
  );
}

export default App;