// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";

import LoginPage from "./pages/LoginPage";
import BooksPage from "./pages/BooksPage";
import AdminPage from "./pages/AdminPage";
import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import RegisterAdminPage from "./pages/RegisterAdminPage";

const token = localStorage.getItem("token");
if (token) {
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

const roles = JSON.parse(localStorage.getItem("roles") || "[]");

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
<Route path="/register" element={<RegisterPage />} />
<Route path="/register-admin" element={<RegisterAdminPage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/admin"
          element={
            token && roles.includes("ROLE_ADMIN") ? (
              <AdminPage />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/books"
          element={
            token && (roles.includes("ROLE_USER") || roles.includes("ROLE_ADMIN")) ? (
              <BooksPage />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
