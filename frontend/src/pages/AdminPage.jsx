import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminPage() {
  const [activeTab, setActiveTab] = useState("books");
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [bookForm, setBookForm] = useState({ title: "", author: "", isbn: "", quantity: 1, imageBase64: "" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [newAdmin, setNewAdmin] = useState({ username: "", email: "", password: "" });
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("token");
  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  useEffect(() => {
    fetchBooks();
    fetchUsers();
    fetchRequests();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:8080/books/getallbooks", authHeader);
      setBooks(res.data);
    } catch (err) {
      console.error("Failed to fetch books", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8080/admin/allusers", authHeader);
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:8080/bookrequests/pending", authHeader);
      setRequests(res.data);
    } catch (err) {
      console.error("Failed to fetch requests", err);
    }
  };

  const handleImageUpload = (e) => {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onloadend = () => {
    setBookForm((prev) => ({
      ...prev,
      imageBase64: reader.result,
    }));
  };

  if (file) {
    reader.readAsDataURL(file);
  }
};

  const handleApprove = async (id) => {
    await axios.post(`http://localhost:8080/bookrequests/approve/${id}`, {}, authHeader);
    fetchRequests();
  };

  const handleReject = async (id) => {
    await axios.post(`http://localhost:8080/bookrequests/reject/${id}`, {}, authHeader);
    fetchRequests();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const handleBookChange = (e) => {
    setBookForm({ ...bookForm, [e.target.name]: e.target.value });
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    const payload = {
      ...bookForm,
      quantity: Number(bookForm.quantity),
      isAvailable: Number(bookForm.quantity) > 0,
    };

    try {
      if (editMode) {
        await axios.put(`http://localhost:8080/books/updatebook/${editId}`, payload, authHeader);
      } else {
        await axios.post("http://localhost:8080/books/addbook", payload, authHeader);
      }
      fetchBooks();
      setBookForm({ title: "", author: "", isbn: "", quantity: 1 });
      setEditMode(false);
      setEditId(null);
    } catch (err) {
      console.error("Book operation failed", err);
      alert("Failed to add or update book.");
    }
  };

const handleDeleteBook = async (bookId) => {
  try {
    const token = localStorage.getItem('token');

    const response = await axios.delete(`http://localhost:8080/books/deletebook/${bookId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    console.log('Book deleted successfully:', response.data);
    fetchBooks(); // ✅ Refresh the book list after deletion
  } catch (error) {
    console.error('Delete book failed', error);
    alert("Failed to delete book.");
  }
};
  const handleEditBook = (book) => {
    setEditMode(true);
    setEditId(book.id);
    setBookForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      quantity: book.quantity,
      imageBase64: book.imageBase64 || "",
    });
  };

  const handleRegisterAdmin = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/admin/registeradminuser", newAdmin, authHeader);
      alert("Admin registered successfully!");
      setNewAdmin({ username: "", email: "", password: "" });
    } catch (err) {
      console.error("Admin registration failed", err);
      alert("Failed to register admin.");
    }
  };

  const styles = {
    container: {
      fontFamily: "Segoe UI, sans-serif",
      padding: "2rem",
      maxWidth: "1100px",
      margin: "auto",
      background: "#f4f6f8",
      borderRadius: "12px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },
    topBar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "2rem",
    },
    header: {
      margin: 0,
      color: "#343a40",
    },
    logoutButton: {
      padding: "8px 16px",
      background: "#6c757d",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "500",
    },
    tabBar: {
      display: "flex",
      justifyContent: "center",
      marginBottom: "2rem",
      gap: "1rem",
    },
    section: {
      padding: "1.5rem",
      borderRadius: "10px",
      background: "#ffffff",
      boxShadow: "0 2px 6px rgba(0, 0, 0, 0.06)",
      marginTop: "1.5rem",
    },
    input: {
      marginRight: "10px",
      marginBottom: "10px",
      padding: "10px",
      borderRadius: "5px",
      border: "1px solid #ccc",
      fontSize: "14px",
    },
    button: {
      padding: "10px 20px",
      background: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "500",
    },
    cancelButton: {
      padding: "10px 20px",
      background: "#6c757d",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "500",
    },
    deleteButton: {
      padding: "10px 20px",
      background: "#dc3545",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "500",
    },
    table: {
      width: "100%",
      marginTop: "1.5rem",
      borderCollapse: "collapse",
      fontSize: "14px",
    },
    cell: {
      border: "1px solid #dee2e6",
      padding: "10px",
      textAlign: "left",
    },
    tabButton: (tab) => ({
      padding: "10px 20px",
      background: activeTab === tab ? "#007bff" : "#e9ecef",
      color: activeTab === tab ? "#fff" : "#333",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "500",
    }),
  };

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <h2 style={styles.header}>📘 Admin Dashboard</h2>
        <button onClick={handleLogout} style={styles.logoutButton}>Logout</button>
      </div>

      <div style={styles.tabBar}>
        <button onClick={() => setActiveTab("books")} style={styles.tabButton("books")}>📚 Books</button>
        <button onClick={() => setActiveTab("users")} style={styles.tabButton("users")}>👥 Users</button>
        <button onClick={() => setActiveTab("admin")} style={styles.tabButton("admin")}>🛡️ Register Admin</button>
        <button onClick={() => setActiveTab("requests")} style={styles.tabButton("requests")}>📩 Book Requests</button>
      </div>

      {activeTab === "books" && (
        <div style={styles.section}>
          <h3>{editMode ? "✏️ Update Book" : "➕ Add Book"}</h3>
          <form onSubmit={handleAddBook} style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <input style={{ ...styles.input, width: "calc(25% - 12px)" }} name="title" placeholder="Title" value={bookForm.title} onChange={handleBookChange} required />
            <input style={{ ...styles.input, width: "calc(25% - 12px)" }} name="author" placeholder="Author" value={bookForm.author} onChange={handleBookChange} required />
            <input style={{ ...styles.input, width: "calc(25% - 12px)" }} name="isbn" placeholder="ISBN" value={bookForm.isbn} onChange={handleBookChange} required />
            <input style={{ ...styles.input, width: "10%" }} name="quantity" type="number" min="1" value={bookForm.quantity} onChange={handleBookChange} required />
<div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", marginBottom: "10px" }}>
  <input
    type="file"
    accept="image/*"
    onChange={handleImageUpload}
    style={{ marginBottom: "6px", marginTop: "4px" }}
  />
  {bookForm.imageBase64 && (
    <img
      src={bookForm.imageBase64}
      alt="Preview"
      style={{
        width: "200px",
        height: "auto",
        borderRadius: "6px",
        border: "1px solid #ccc",
      }}
    />
  )}
</div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button type="submit" style={styles.button}>{editMode ? "Update" : "Add"}</button>
              {editMode && <button type="button" onClick={() => {
                setEditMode(false);
                setEditId(null);
                setBookForm({ title: "", author: "", isbn: "", quantity: 1, imageBase64: "" });
              }} style={styles.cancelButton}>Cancel</button>}
            </div>
          </form>

          <h3 style={{ marginTop: "2rem" }}>📖 Book List</h3>
          <table style={styles.table}>
            <thead style={{ backgroundColor: "#f1f3f5" }}>
              <tr>
                <th style={styles.cell}>Image</th>
                <th style={styles.cell}>Title</th>
                <th style={styles.cell}>Author</th>
                <th style={styles.cell}>ISBN</th>
                <th style={styles.cell}>Qty</th>
                <th style={styles.cell}>Available</th>
                <th style={styles.cell}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books
                .filter((b) =>
                  b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  b.author.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((b) => (
<tr key={b.id}>
  <td style={styles.cell}>
    {b.imageBase64 ? (
      <img
        src={b.imageBase64}
        alt="Book"
        style={{ width: "100px", height: "auto", borderRadius: "6px", border: "1px solid #ccc" }}
      />
    ) : (
      <img
  src={b.imageBase64 || "https://via.placeholder.com/60x90?text=No+Image"}
  alt="Book"
  style={{ width: "60px", height: "auto", borderRadius: "4px", border: "1px solid #ccc" }}
/>

    )}
  </td>
  <td style={styles.cell}>{b.title}</td>
  <td style={styles.cell}>{b.author}</td>
  <td style={styles.cell}>{b.isbn}</td>
  <td style={styles.cell}>{b.quantity}</td>
  <td style={styles.cell}>{b.isAvailable ? "Yes" : "No"}</td>
  <td style={styles.cell}>
    <button style={{ ...styles.button, marginRight: "8px" }} onClick={() => handleEditBook(b)}>Edit</button>
    <button style={styles.deleteButton} onClick={() => handleDeleteBook(b.id)}>Delete</button>
  </td>
</tr>

                ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "users" && (
        <div style={styles.section}>
          <h3>👥 Registered Users</h3>
          <table style={styles.table}>
            <thead style={{ backgroundColor: "#f1f3f5" }}>
              <tr>
                <th style={styles.cell}>ID</th>
                <th style={styles.cell}>Username</th>
                <th style={styles.cell}>Email</th>
                <th style={styles.cell}>Roles</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td style={styles.cell}>{u.id}</td>
                  <td style={styles.cell}>{u.username}</td>
                  <td style={styles.cell}>{u.email}</td>
                  <td style={styles.cell}>{u.roles.map((r) => r.replace("ROLE_", "")).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "admin" && (
        <div style={styles.section}>
          <h3>🛡️ Register New Admin</h3>
          <form onSubmit={handleRegisterAdmin} style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "400px" }}>
            <input style={styles.input} name="username" placeholder="Username" value={newAdmin.username} onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })} required />
            <input style={styles.input} name="email" type="email" placeholder="Email" value={newAdmin.email} onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })} required />
            <input style={styles.input} name="password" type="password" placeholder="Password" value={newAdmin.password} onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })} required />
            <button type="submit" style={styles.button}>Register Admin</button>
          </form>
        </div>
      )}

      {activeTab === "requests" && (
        <div style={styles.section}>
          <h3>📩 Pending Book Requests</h3>
          {requests.length === 0 ? (
            <p>No pending requests.</p>
          ) : (
            <table style={styles.table}>
              <thead style={{ backgroundColor: "#f1f3f5" }}>
                <tr>
                  <th style={styles.cell}>User</th>
                  <th style={styles.cell}>Book</th>
                  <th style={styles.cell}>Type</th>
                  <th style={styles.cell}>Request Date</th>
                  <th style={styles.cell}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r.id}>
                    <td style={styles.cell}>{r.user?.username}</td>
                    <td style={styles.cell}>{r.book?.title}</td>
                    <td style={styles.cell}>{r.requestType}</td>
                    <td style={styles.cell}>{r.requestDate}</td>
                    <td style={styles.cell}>
                      <button onClick={() => handleApprove(r.id)} style={{ ...styles.button, marginRight: "8px" }}>Approve</button>
                      <button onClick={() => handleReject(r.id)} style={styles.deleteButton}>Reject</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminPage;
