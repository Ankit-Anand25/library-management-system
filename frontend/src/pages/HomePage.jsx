import React from "react";
import { useNavigate } from "react-router-dom";
import libraryBanner from "../assets/library-banner.jpg"; // ✅ Ensure this image exists

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif", backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={logoContainer}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
            alt="Library Logo"
            style={logoStyle}
          />
          <h1 style={titleStyle}>Online Library Management System</h1>
        </div>
        <nav>
          <ul style={navList}>
            <li
              style={navItemStyle}
              onMouseEnter={e => (e.target.style.textDecoration = "underline")}
              onMouseLeave={e => (e.target.style.textDecoration = "none")}
              onClick={() => navigate("/login")}
            >
              User Login
            </li>
            <li
              style={navItemStyle}
              onMouseEnter={e => (e.target.style.textDecoration = "underline")}
              onMouseLeave={e => (e.target.style.textDecoration = "none")}
              onClick={() => navigate("/register")}
            >
              User Signup
            </li>
            <li
              style={navItemStyle}
              onMouseEnter={e => (e.target.style.textDecoration = "underline")}
              onMouseLeave={e => (e.target.style.textDecoration = "none")}
              onClick={() => navigate("/adminlogin")}
            >
              Admin Login
            </li>
          </ul>
        </nav>
      </header>

      {/* Banner Section */}
      <div style={{ textAlign: "center", padding: "3rem 0" }}>
        <img
          src={libraryBanner}
          alt="Library Banner"
          style={{
            width: "60%",
            maxWidth: "700px",
            border: "4px solid #6f42c1",
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          }}
        />
        <h1 style={{ marginTop: "2rem", fontSize: "2rem", color: "#343a40" }}>
          Welcome to Your Digital Library 📚
        </h1>
      </div>
    </div>
  );
}

// Header Styles
const headerStyle = {
  backgroundColor: "#ffffff",
  borderBottom: "2px solid #6f42c1",
  padding: "1rem 2rem",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
};

const logoContainer = {
  display: "flex",
  alignItems: "center",
};

const logoStyle = {
  width: "40px",
  height: "40px",
  marginRight: "12px",
};

const titleStyle = {
  fontSize: "1.4rem",
  fontWeight: "600",
  color: "#333",
  margin: 0,
};

const navList = {
  listStyleType: "none",
  display: "flex",
  gap: "2rem",
  margin: 0,
  padding: 0,
};

const navItemStyle = {
  fontSize: "1.05rem",
  fontWeight: "bold",
  color: "#6f42c1",
  cursor: "pointer",
  transition: "color 0.3s, border-bottom 0.3s",
};

export default HomePage;
