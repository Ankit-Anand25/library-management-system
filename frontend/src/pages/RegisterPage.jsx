import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("http://localhost:8080/auth/registernormaluser", form);
      alert("User registered successfully!");
      navigate("/login");
    } catch (err) {
      console.error(err);
      setError("Registration failed. Try another username or check server.");
    }
  };

  const styles = {
    page: {
      backgroundColor: "#f0f2f5",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "'Segoe UI', sans-serif",
    },
    container: {
      padding: "2.5rem",
      maxWidth: "400px",
      width: "100%",
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    },
    title: {
      textAlign: "center",
      marginBottom: "2rem",
      fontSize: "1.8rem",
      color: "#007bff",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "1.2rem",
    },
    input: {
      padding: "0.8rem 1rem",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "1rem",
      outlineColor: "#007bff",
    },
    button: {
      padding: "0.8rem",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "600",
      fontSize: "1rem",
      transition: "background-color 0.3s ease",
    },
    error: {
      color: "red",
      marginTop: "0.75rem",
      textAlign: "center",
      fontSize: "0.95rem",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>📝 Register as User</h2>
        <form onSubmit={handleRegister} style={styles.form}>
          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
            style={styles.input}
          />
          <button
            type="submit"
            style={styles.button}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#0056b3")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#007bff")}
          >
            Register
          </button>
          {error && <p style={styles.error}>{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
