import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function TodoList() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tasks, setTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [viewTask, setViewTask] = useState(null); // For modal view
  const navigate = useNavigate();

  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    const newTask = { text: task, date, time };
    if (editingIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editingIndex] = newTask;
      setTasks(updatedTasks);
      setEditingIndex(null);
    } else {
      setTasks([...tasks, newTask]);
    }

    setTask("");
    setDate("");
    setTime("");
  };

  const editTask = (index) => {
    const selectedTask = tasks[index];
    setTask(selectedTask.text);
    setDate(selectedTask.date);
    setTime(selectedTask.time);
    setEditingIndex(index);
  };

  const deleteTask = (index) => {
    const deleted = tasks[index];
    setDeletedTasks([...deletedTasks, deleted]);
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const viewTaskDetails = (task) => {
    setViewTask(task);
  };

  const closeModal = () => {
    setViewTask(null);
  };

  // Navigate to History page
  const goToHistory = () => {
    navigate("/history", { state: { tasks, deletedTasks } });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <h1 style={{ color: "#fff", marginBottom: "30px" }}>To-Do List</h1>

      <div
        style={{
          background: "rgba(255,255,255,0.95)",
          borderRadius: "12px",
          padding: "25px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          width: "350px",
        }}
      >
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={addTask}
          style={{
            backgroundColor: "#6C63FF",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "10px",
            width: "100%",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {editingIndex !== null ? "Update Task" : "Add Task"}
        </button>
      </div>

      <button
        onClick={goToHistory}
        style={{
          marginTop: "25px",
          backgroundColor: "#333",
          color: "#fff",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        View History
      </button>

      {/* Active Tasks */}
      <div style={{ marginTop: "30px", width: "350px" }}>
        <h2 style={{ color: "#fff", textAlign: "center" }}>Active Tasks</h2>
        {tasks.length === 0 ? (
          <p style={{ textAlign: "center", color: "#fff" }}>No active tasks</p>
        ) : (
          tasks.map((t, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "12px 15px",
                marginBottom: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <div>
                <strong>{t.text}</strong>
                <div style={{ fontSize: "13px", color: "#555" }}>
                  {t.date} {t.time && `at ${t.time}`}
                </div>
              </div>
              <div>
                <button
                  onClick={() => viewTaskDetails(t)}
                  style={{
                    backgroundColor: "#4CAF50",
                    border: "none",
                    borderRadius: "6px",
                    padding: "5px 8px",
                    marginRight: "5px",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  View
                </button>
                <button
                  onClick={() => editTask(i)}
                  style={{
                    backgroundColor: "#FFD700",
                    border: "none",
                    borderRadius: "6px",
                    padding: "5px 8px",
                    marginRight: "5px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTask(i)}
                  style={{
                    backgroundColor: "#FF6B6B",
                    border: "none",
                    borderRadius: "6px",
                    padding: "5px 8px",
                    cursor: "pointer",
                    color: "#fff",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* View Modal */}
      {viewTask && (
        <div
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "10px",
              width: "300px",
              textAlign: "center",
            }}
          >
            <h3>Task Details</h3>
            <p><strong>Task:</strong> {viewTask.text}</p>
            <p><strong>Date:</strong> {viewTask.date}</p>
            <p><strong>Time:</strong> {viewTask.time}</p>
            <button
              onClick={closeModal}
              style={{
                background: "#6C63FF",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "8px 16px",
                marginTop: "10px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoList;





