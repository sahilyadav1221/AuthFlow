# 🔐 AuthFlow – Authentication & Authorization System

AuthFlow is a **production-grade authentication and authorization backend** built to demonstrate how modern applications manage **secure user access, role-based permissions, and protected APIs**.  
The project follows **real-world backend best practices** and is suitable for learning, interviews, and scalable system design demonstrations.

---

## 📌 Project Overview

AuthFlow implements a complete authentication lifecycle including:

- Secure user registration and login
- JWT-based authentication
- Role-Based Access Control (RBAC)
- Protected REST APIs
- Clean and scalable backend architecture

This project simulates how **enterprise backend systems** handle authentication and authorization securely and efficiently.

---

## 🎯 Objectives

- Build a **secure and scalable authentication system**
- Implement **role-based access control**
- Follow **clean architecture principles**
- Demonstrate **real-world backend workflows**
- Provide a reusable auth foundation for larger systems

---

## 🧠 Core Concepts

- Authentication vs Authorization
- JWT (Access & Refresh Tokens)
- Password hashing & security
- Middleware-based request protection
- RESTful API design
- Database schema design for auth systems

---

## 🚀 Features

### 🔑 Authentication
- User registration
- User login
- Password hashing using bcrypt
- JWT token generation & validation
- Secure logout flow

### 🛂 Authorization (RBAC)
- Multiple roles (Admin, User, Manager)
- Role-based API protection
- Permission enforcement using middleware
- Fine-grained access control

### 🧩 Backend Architecture
- Controller–Service–Repository pattern
- Centralized error handling
- Request validation (Zod / Joi)
- Environment-based configuration
- Scalable folder structure

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- JWT (JSON Web Tokens)
- bcrypt
- PostgreSQL / MySQL / MongoDB
- Zod / Joi for validation

### DevOps & Tools
- Docker (optional)
- Swagger / OpenAPI
- Git & GitHub
- Environment variables (`.env`)

### Frontend (Optional)
- HTML, CSS, JavaScript
- React (for API testing UI)

---

## 📂 Project Structure

authflow/
├── src/
│ ├── controllers/
│ ├── services/
│ ├── routes/
│ ├── middlewares/
│ ├── models/
│ ├── validators/
│ ├── utils/
│ └── config/
├── tests/
├── docs/
├── .env.example
├── package.json
└── README.md



This structure ensures **maintainability, scalability, and testability**.

---

## ▶️ Quick Start (MySQL + Node + React)

### 1) Create database + tables

- Create a MySQL database named `authflow`
- Run the schema: [sql/schema.sql](sql/schema.sql)

### 2) Backend env

- Copy `.env.example` → `.env` and set DB creds + `JWT_SECRET`

### 3) Install + run

```powershell
npm install
node src/index.js
```

In another terminal:

```powershell
cd client
npm install
npm start
```

### 4) URLs

- API base: `http://localhost:4000/api/v1`
- Swagger: `http://localhost:4000/api-docs`
- Client: `http://localhost:3000`

---

## 🔐 Auth Notes

- Login sets an HttpOnly cookie `accessToken` (more secure than localStorage).
- Backend accepts JWT via `Authorization: Bearer <token>` OR the cookie.
- Registration always creates a `USER` by default (don’t allow self-admin).

---

## ✅ Tasks Rules

- `USER` can only CRUD their own tasks
- `ADMIN` can view all tasks
- `DELETE /tasks/:id` is `ADMIN`-only

---

## 🧪 Evaluation Guide

Follow the reviewer checklist here: [docs/EVALUATION_GUIDE.md](docs/EVALUATION_GUIDE.md)

---

## 🔐 Role-Based Access Control (RBAC)

AuthFlow restricts access to APIs based on user roles.

### Example Roles
- **Admin** – Full system access
- **User** – Access to personal resources
- **Manager** – Access to specific protected endpoints

### RBAC Flow
1. User logs in and receives a JWT
2. Token contains role information
3. Middleware validates token & role
4. Access is granted or denied

---

## 📡 API Endpoints (Sample)

| Method | Endpoint | Description | Access |
|------|---------|-------------|--------|
| POST | `/auth/register` | Register user | Public |
| POST | `/auth/login` | Login user | Public |
| GET | `/users/profile` | Get user profile | Authenticated |
| GET | `/admin/dashboard` | Admin dashboard | Admin |

---

## 🔒 Security Practices

- Passwords stored using strong hashing
- JWT secrets stored in environment variables
- Input validation for all requests
- Centralized error handling
- Protected routes using middleware

---

## 🧪 Testing

- Unit tests for services
- API testing using Postman / Swagger
- Role-based access validation
- Edge case handling

---

## 🌱 Future Enhancements

- OAuth (Google, GitHub)
- Multi-factor authentication (MFA)
- Refresh token rotation
- Redis-based token blacklisting
- Audit logs & activity tracking

---

## 📚 Learning Outcomes

- Designing secure authentication systems
- Implementing RBAC correctly
- Writing scalable backend code
- Understanding security best practices
- Backend interview readiness

---

## 🤝 Contribution

Contributions and suggestions are welcome.  
Feel free to fork the repository and submit pull requests.

------------------------------------------------ THE END ------------------------------------
