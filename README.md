# Project Overview : Naddam Hyatk Backend

The backend of **Naddam Hyatk**, a modern task management application built with Express.js. It provides a secure RESTful API for user authentication, task management, and business logic, while ensuring reliable communication with the MongoDB database.

This repository contains only the backend application. For an overview of the entire project, including the frontend, system architecture, and general documentation, please refer to the main project repository.

- **Main Repository :** [naddam-hyatk](https://github.com/abdrahmangarara/naddam-hyatk.git)

## Project Architecture

The backend follows a modular layered architecture designed to ensure scalability, maintainability, and a clear separation of responsibilities. Each directory has a dedicated purpose, making the codebase easier to navigate, extend, and maintain.

```text
backend/
├── src/
│   ├── config/         # Application configuration
│   ├── controllers/    # Request handlers
│   ├── middlewares/    # Custom Express middlewares
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── types/          # TypeScript type definitions
│   ├── utils/          # Utility functions
│   ├── validations/    # Request validation schemas
│   └── app.js          # Express application configuration
│
└── server.js           # Server entry point
```

### Architecture Principles

- **Layered Architecture** – Responsibilities are divided into dedicated layers to improve maintainability and scalability.
- **Separation of Concerns** – Routing, business logic, validation, and data access are organized into independent modules.
- **Service Layer** – Business logic is encapsulated in services, keeping controllers focused on handling HTTP requests and responses.
- **Middleware Pipeline** – Authentication, validation, and error handling are implemented through reusable Express middlewares.

## Data Models

The backend uses MongoDB as its database, with Mongoose providing the object data modeling (ODM) layer. The application is built around two core models.

### User

Represents an authenticated user of the application.

| Field       | Type   | Description                |
| ----------- | ------ | -------------------------- |
| `name`      | String | User's full name           |
| `email`     | String | Unique email address       |
| `password`  | String | Hashed password            |
| `createdAt` | Date   | Account creation timestamp |
| `updatedAt` | Date   | Last update timestamp      |

### Task

Represents a task created and managed by a user.

| Field         | Type     | Description                 |
| ------------- | -------- | --------------------------- |
| `title`       | String   | Task title                  |
| `description` | String   | Task description            |
| `status`      | String   | Current task status         |
| `priority`    | String   | Task priority level         |
| `dueDate`     | Date     | Task due date               |
| `user`        | ObjectId | Reference to the task owner |
| `createdAt`   | Date     | Task creation timestamp     |
| `updatedAt`   | Date     | Last update timestamp       |

### Relationship

- A **User** can own multiple **Tasks**.
- Each **Task** belongs to exactly one **User** through a MongoDB reference (`ObjectId`).

## API Endpoints

The backend exposes a RESTful API that enables secure communication between the frontend and the database. All endpoints return JSON responses and follow standard HTTP methods and status codes.

### Authentication

| Method | Endpoint           | Description                       |
| ------ | ------------------ | --------------------------------- |
| POST   | /api/auth/register | Register a new user               |
| POST   | /api/auth/login    | Authenticate a user               |
| GET    | /api/auth/verify   | Verify user authentication status |

> All authentication endpoints return a JWT token upon successful login or registration, which must be included in the `Authorization` header for protected routes.

### Tasks

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| GET    | /api/tasks          | Get all tasks       |
| GET    | /api/tasks/stats    | Get task statistics |
| GET    | /api/tasks/recent   | Get recent tasks    |
| GET    | /api/tasks/upcoming | Get upcoming tasks  |
| GET    | /api/tasks/:id      | Get a task by ID    |
| POST   | /api/tasks          | Create a new task   |
| PUT    | /api/tasks/:id      | Update a task       |
| DELETE | /api/tasks/:id      | Delete a task       |

> All task-related endpoints are protected and require a valid JWT token for access.

## Getting Started

Follow the steps below to set up and run the backend application locally.

### Installation

- Clone the repository:

```bash
git clone https://github.com/abdrahmangarara/naddam-hyatk-backend.git
```

- Navigate to the project directory:

```bash
cd naddam-hyatk-backend
```

- Install the dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root and configure the required environment variables.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### Run the Development Server

Start the backend server:

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:5000
```

# Related Repository

The backend serves as the RESTful API for the Next.js frontend application, handling authentication, business logic, and data management.

- **Frontend Repository :**  [naddam-hyatk-frontend](https://github.com/abdrahmangarara/naddam-hyatk-frontend.git)