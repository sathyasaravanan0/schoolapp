import React from "react";
import { useNavigate } from "react-router-dom";

function Driver() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>🚌 Driver Dashboard</h1>
      <p>Welcome, Driver!</p>
      <button onClick={() => navigate("/")}>Logout</button>
    </div>
  );
}

export default Driver;
