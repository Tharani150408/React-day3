
import React from "react";
import {Routes, Route } from "react-router-dom";
import TodoList from "./To.jsx";
import Login from "./Login.jsx"
import History from "./History.jsx";
export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />     
        <Route path="/To" element={<TodoList />} /> 
         <Route path="/History" element={<History />} /> 
      </Routes>
    </div>
  );
}
