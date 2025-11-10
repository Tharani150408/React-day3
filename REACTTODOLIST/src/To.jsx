import React, { useState } from "react";

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task=== "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>To-Do List</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
        style={{
          padding: "6px",
          width: "200px",
          border: "1px solid gray",
         
        }}
      />

      <button
        onClick={addTask}
        style={{
          marginLeft: "10px",
          padding: "6px 12px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
       
          cursor: "pointer",
        }}
      >
        Add
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }} >
        {tasks.map((t, index) => (
          <li
            key={index}
            style={{
             
              padding: "8px",
              margin: "6px auto",
              width: "250px",
              borderRadius: "5px",
            }}
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;