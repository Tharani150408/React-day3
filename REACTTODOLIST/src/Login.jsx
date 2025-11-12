import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const goToTo = () => {
    if (password === "Rudhra@15" && email=== "Thara@gmail.com") {
      navigate("/To");
    } else {
      alert("Please enter the correct email or password");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(10px)",
          padding: "50px 40px",
          borderRadius: "20px",
          boxShadow: "0 8px 32px rgba(31, 38, 135, 0.37)",
          textAlign: "center",
          width: "350px",
          color: "#fff",
          border: "1px solid rgba(255, 255, 255, 0.18)",
        }}
      >
        <h2
          style={{
            marginBottom: "30px",
            fontSize: "28px",
            fontWeight: "600",
            color: "#fff",
          }}
        >
          To-Do Login
        </h2>

        <div style={{ marginBottom: "20px" }}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              width: "100%",
              outline: "none",
              fontSize: "15px",
              backgroundColor: "rgba(255, 255, 255, 0.9)",
              color: "#333",
            }}
          />
        </div>

        <div style={{ marginBottom: "25px" }}>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              width: "100%",
              outline: "none",
              fontSize: "15px",
              backgroundColor: "rgba(255, 255, 255, 0.9)",
              color: "#333",
            }}
          />
        </div>

        <button
          onClick={goToTo}
          style={{
            backgroundColor: "#6C63FF",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "12px 25px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
            width: "100%",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "#5848d9";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "#6C63FF";
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;

