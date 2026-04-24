import React, { useEffect, useState } from "react";
import axios from "axios";

function BooksPage() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [activeTab, setActiveTab] = useState("books");

  const token = localStorage.getItem("token");
  if (token && !axios.defaults.headers.common["Authorization"]) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  useEffect(() => {
    fetchBooks();
    fetchIssuedBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get("http://localhost:8080/books/getallbooks");
      setBooks(response.data);
    } catch (err) {
      console.error("Failed to fetch books:", err);
      setError("Failed to load books.");
    }
  };

  const fetchIssuedBooks = async () => {
    try {
      const response = await axios.get("http://localhost:8080/issuerecords/myissuedbooks");
      setIssuedBooks(response.data);
    } catch (err) {
      console.error("Failed to fetch issued books:", err);
    }
  };

  const handleRequest = async (bookId, type) => {
    try {
      await axios.post(`http://localhost:8080/bookrequests/request/${bookId}/${type}`);
      alert(`${type} request sent to admin!`);
    } catch (err) {
      console.error("Request failed", err);
      alert("Failed to send request.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.isbn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "2rem", fontFamily: "Segoe UI, sans-serif", color: "#333" }}>
      <div style={navbarStyle}>
        <div>
          <button
            onClick={() => setActiveTab("books")}
            style={{
              ...navButtonStyle,
              backgroundColor: activeTab === "books" ? "#007bff" : "#e0e0e0",
              color: activeTab === "books" ? "#fff" : "#333",
            }}
          >
            📚 Books
          </button>
          <button
            onClick={() => setActiveTab("records")}
            style={{
              ...navButtonStyle,
              backgroundColor: activeTab === "records" ? "#007bff" : "#e0e0e0",
              color: activeTab === "records" ? "#fff" : "#333",
            }}
          >
            📖 Issued Records
          </button>
        </div>
        <button onClick={handleLogout} style={logoutStyle}>Logout</button>
      </div>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {activeTab === "books" && (
        <>
          <h2 style={{ marginBottom: "1rem", fontWeight: "500" }}>Available Books</h2>

          <input
            type="text"
            placeholder="Search by title, author, ISBN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "0.7rem 1rem",
              marginBottom: "1.5rem",
              width: "100%",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />

          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "3rem" }}>
            <thead>
              <tr style={{ backgroundColor: "#f5f5f5" }}>
                 <th style={thStyle}>Image</th>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Author</th>
                <th style={thStyle}>ISBN</th>
                <th style={thStyle}>Quantity</th>
                <th style={thStyle}>Availability</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "1rem" }}>No books found.</td>
                </tr>
              ) : (
                filteredBooks.map((book) => (
                  <tr key={book.id} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={tdStyle}>
    {book.imageBase64 ? (
      <img
        src={book.imageBase64}
        alt="Book"
        style={{ width: "100px", height: "auto", borderRadius: "6px", border: "1px solid #ccc" }}
      />
    ) : (
      "No Image"
    )}
  </td>
                    <td style={tdStyle}>{book.title}</td>
                    <td style={tdStyle}>{book.author}</td>
                    <td style={tdStyle}>{book.isbn}</td>
                    <td style={tdStyle}>{book.quantity}</td>
                    <td style={{ ...tdStyle, color: book.quantity > 0 ? "green" : "red" }}>
                      {book.quantity > 0 ? "Available" : "Not Available"}
                    </td>
                    <td style={tdStyle}>
                      <button
                        onClick={() => handleRequest(book.id, "ISSUE")}
                        disabled={book.quantity <= 0}
                        style={{
                          ...btnStyle,
                          backgroundColor: "#007bff",
                          opacity: book.quantity <= 0 ? 0.6 : 1,
                        }}
                      >
                        Request Issue
                      </button>

                      {issuedBooks.some((rec) => rec.book.id === book.id && !rec.isReturned) && (
                        <button
                          onClick={() => handleRequest(book.id, "RETURN")}
                          style={{ ...btnStyle, backgroundColor: "#6c757d" }}
                        >
                          Request Return
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </>
      )}

      {activeTab === "records" && (
        <>
          <h2 style={{ marginBottom: "1rem", fontWeight: "500" }}>Your Issued Books</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f5f5f5" }}>
               <th style={thStyle}>Image</th>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Author</th>
                <th style={thStyle}>Issue Date</th>
                <th style={thStyle}>Due Date</th>
                <th style={thStyle}>Due Amount</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {issuedBooks.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "1rem" }}>
                    You haven't issued any books.
                  </td>
                </tr>
              ) : (
                issuedBooks.map((record) => {
                  const today = new Date();
                  const dueDate = new Date(record.dueDate);
                  let dueAmount = 0;

                  if (!record.isReturned && today > dueDate) {
                    const daysLate = Math.floor((today - dueDate) / (1000 * 60 * 60 * 24));
                    dueAmount = daysLate * 10;
                  }

                  return (
                    <tr key={record.id} style={{ borderBottom: "1px solid #eee" }}>
                        <td style={tdStyle}>
    {record.book.imageBase64 ? (
      <img
        src={record.book.imageBase64}
        alt="Book"
        style={{
          width: "100px",
          height: "auto",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />
    ) : (
      "No Image"
    )}
  </td>
                      <td style={tdStyle}>{record.book.title}</td>
                      <td style={tdStyle}>{record.book.author}</td>
                      <td style={tdStyle}>{record.issueDate}</td>
                      <td style={tdStyle}>{record.dueDate}</td>
                      <td style={{ ...tdStyle, color: dueAmount > 0 ? "red" : "green" }}>
                        {dueAmount > 0 ? `₹${dueAmount}` : "₹0"}
                      </td>
                      <td style={{ ...tdStyle, color: record.isReturned ? "green" : "orange" }}>
                        {record.isReturned ? "Returned" : "Issued"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

const navbarStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "2rem",
};

const navButtonStyle = {
  padding: "0.6rem 1.2rem",
  marginRight: "0.8rem",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "0.95rem",
  fontWeight: "500",
};

const logoutStyle = {
  padding: "0.5rem 1rem",
  backgroundColor: "#6c757d",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "500",
};

const thStyle = {
  padding: "0.75rem",
  fontWeight: "600",
  textAlign: "left",
  borderBottom: "2px solid #ddd",
};

const tdStyle = {
  padding: "0.75rem",
  fontSize: "0.95rem",
};

const btnStyle = {
  padding: "0.4rem 0.8rem",
  marginRight: "0.5rem",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "0.85rem",
};

export default BooksPage;
