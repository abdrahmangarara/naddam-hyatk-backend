# Naddam Hyatk API

Task Management REST API built with Node.js, Express.js, and MongoDB.

> “Naddam Hyatk” means “Organize Your Life”.

---

# 📌 Overview

Naddam Hyatk is a backend REST API for a task management application.

The project allows users to:

* authenticate securely,
* manage their personal tasks,
* organize tasks by status and priority,
* track their progress efficiently.

This project follows a clean and scalable architecture inspired by real-world backend applications.

---

# 🚀 Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token
* bcrypt

---

# 📂 Project Structure

```bash
naddam-hyatk-backend/
│
├── src/
│   ├── config/          # Database connection and environment configuration
│   ├── controllers/     # Handle request and response logic
│   ├── middlewares/     # Authentication and custom middlewares
│   ├── models/          # Mongoose models and schemas
│   ├── routes/          # API endpoint definitions
│   └── services/        # Reusable business logic
│
├── .gitignore           # Ignored files and folders
├── package.json         # Project dependencies and scripts
└── server.js            # Application entry point
```


---

# ⚙️ Installation

## 1️⃣ Clone the repository

```bash
git clone https://github.com/abdrahmangarara/naddam-hyatk-backend.git
cd naddam-hyatk-backend
```

---

## 2️⃣ Install dependencies

```bash
npm install
```

---

## 3️⃣ Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

---

## 4️⃣ Run the server

```bash
npm run dev
```

---

# 🏗️ Architecture

The backend follows a layered architecture:

* Routes
* Controllers
* Services
* Models
* Middlewares

This structure improves:

* scalability,
* maintainability,
* code organization,
* separation of concerns.

---

# 🔐 Authentication

Authentication is implemented using JWT.

## Authentication Flow

1. User logs in
2. Server generates a JWT token
3. Token is sent to the client
4. Protected routes verify the token using middleware

---

# 📌 API Endpoints

## 🔑 Authentication Routes

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |

---

## ✅ Task Routes

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| GET    | `/api/tasks`     | Get all tasks     |
| GET    | `/api/tasks/:id` | Get a task        |
| POST   | `/api/tasks`     | Create a new task |
| PUT    | `/api/tasks/:id` | Update a task     |
| DELETE | `/api/tasks/:id` | Delete a task     |

---

# 🗄️ Database Models

## 👤 User

```js
{
  name: String,
  email: String,
  password: String
}
```

---

## ✅ Task

```js
{
  title: String,
  description: String,
  status: "todo" | "in-progress" | "done",
  priority: "low" | "medium" | "high",
  dueDate: Date,
  user: ObjectId (reference to User)
}
```

---

# 🔒 Security

The project includes:

* Password hashing with bcrypt
* JWT authentication
* Protected routes
* Environment variables

---

# 📄 License

This project was developed for academic and educational purposes.
