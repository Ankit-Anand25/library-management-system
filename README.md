# 📚 Library Management System (Full Stack)

A full-stack Library Management System built using **Spring Boot (Backend)** and **React (Frontend)**.  
This project supports role-based access with secure authentication and book management features.

---

## 🚀 Features

### 👤 User Features
- View available books
- Search books
- Request to issue books
- Request to return books

### 🛠️ Admin Features
- Add, update, delete books
- Approve/Reject book issue requests
- Approve/Reject return requests
- View users and records
- Register new admins

---

## 🔐 Authentication & Security
- JWT-based authentication
- Role-based access control (Admin/User)
- Secure API endpoints using Spring Security

---

## 📸 Screenshots

### 🏠 Home Page
![Home](screenshots/homepage.png)

---

### 🔐 Login Page
![Login](screenshots/login.png)

---

### 📚 User Dashboard
![User Dashboard 1](screenshots/user-dashboard-1.png)
![User Dashboard 2](screenshots/user-dashboard-2.png)

---

### 🛠️ Admin Dashboard
![Admin Dashboard 1](screenshots/admin-books.png)
![Admin Dashboard 1](screenshots/admin-users.png)
![Admin Dashboard 2](screenshots/admin-register-admin.png)
![Admin Dashboard 1](screenshots/admin-book-requests.png)

## 🧰 Tech Stack

### Backend:
- Java
- Spring Boot
- Spring Security
- JWT (Authentication)
- Hibernate / JPA
- MySQL

### Frontend:
- React.js
- Axios
- CSS

---

## 📁 Project Structure

```
library-management-system/
│
├── frontend/        # React frontend
│   ├── src/
│   └── package.json
│
├── lmsbackend/      # Spring Boot backend
│   ├── src/
│   └── pom.xml
│
└── .gitignore
```


---

## ⚙️ Setup Instructions

### 🔹 Backend Setup

1. Navigate to backend:
cd lmsbackend


2. Configure database in `application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/librarymanagementsystem
    username: YOUR_DB_USERNAME
    password: YOUR_DB_PASSWORD

jwt:
  secret: YOUR_SECRET_KEY
```


3. Run the backend:
mvn spring-boot:run


---

### 🔹 Frontend Setup

1. Navigate to frontend:
cd frontend


2. Install dependencies:
npm install


3. Start frontend:
npm start


---

## 📌 API Highlights

- `/auth/login` → Login user
- `/books` → View books
- `/admin/*` → Admin operations
- `/requests/*` → Book issue/return requests

---

## 💡 Key Learnings

- Implemented JWT-based authentication system
- Designed role-based authorization
- Built REST APIs with proper layering (Controller → Service → Repository)
- Integrated frontend with backend using Axios
- Handled real-world scenarios like approval workflows

---

## 📈 Future Improvements

- Deploy backend (Render / AWS)
- Deploy frontend (Vercel / Netlify)
- Add pagination & filtering
- Improve UI/UX
- Add unit & integration tests

---

## 👨‍💻 Author

**Ankit Anand**

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!