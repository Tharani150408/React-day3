import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function History() {
  const location = useLocation();
  const navigate = useNavigate();
  const { tasks = [], deletedTasks = [] } = location.state || {};

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #667eea, #764ba2)",
        padding: "30px",
        fontFamily: "'Poppins', sans-serif",
        color: "#fff",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>History</h1>

      <button
        onClick={() => navigate("/To")}
        style={{
          backgroundColor: "#fff",
          color: "#333",
          border: "none",
          borderRadius: "8px",
          padding: "10px 15px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        Back to To-Do
      </button>

      <div>
        <h2>Active Tasks</h2>
        {tasks.length === 0 ? (
          <p>No active tasks</p>
        ) : (
          tasks.map((t, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.2)",
                borderRadius: "10px",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <strong>{t.text}</strong>
              <div style={{ fontSize: "13px" }}>
                {t.date} {t.time && `at ${t.time}`}
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>Deleted Tasks</h2>
        {deletedTasks.length === 0 ? (
          <p>No deleted tasks</p>
        ) : (
          deletedTasks.map((t, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.2)",
                borderRadius: "10px",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <strong>{t.text}</strong>
              <div style={{ fontSize: "13px" }}>
                {t.date} {t.time && `at ${t.time}`}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default History;

