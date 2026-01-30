```markdown
# TaskFlow - To-Do Application

A full-stack web application for managing tasks with boards and to-do lists.

## Tech Stack

Frontend: React.js, Vite, Axios, React Router
Backend: Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcryptjs

## Project Structure

```
todo-app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/ (Login, Register)
│   │   │   ├── Dashboard/ (Dashboard, BoardList, TodoList)
│   │   │   ├── common/ (Navbar, ProtectedRoute)
│   │   │   └── Landing.jsx
│   │   ├── services/ (api.js, auth.js)
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── .env
├── backend/
│   ├── config/ (db.js)
│   ├── models/ (User.js, Board.js, Todo.js)
│   ├── routes/ (auth.js, boards.js, todos.js)
│   ├── middleware/ (auth.js)
│   ├── server.js
│   ├── package.json
│   └── .env
├── package.json
└── README.md
```

## Features

- User registration and login with JWT authentication
- Create, read, update, delete boards
- Create, read, update, delete todos
- Mark todos as complete
- User-specific data (each user sees only their own boards and todos)
- Responsive design

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account

### Installation

1. Install dependencies:
```
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..
```

2. Create backend/.env file:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/todoapp?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
PORT=5000
```

3. Create frontend/.env file:
```
VITE_API_URL=http://localhost:5000/api
```

4. Setup MongoDB Atlas:
- Create a cluster
- Get connection string
- Add IP to whitelist (0.0.0.0/0 for development)
- Create database user

### Running the Application

From root folder:
```
npm start
```

This runs both frontend (port 5174) and backend (port 5000).

Open browser: http://localhost:5174

## API Endpoints

Authentication:
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user

Boards (Protected):
- GET /api/boards - Get all boards
- POST /api/boards - Create board
- PUT /api/boards/:id - Update board
- DELETE /api/boards/:id - Delete board

Todos (Protected):
- GET /api/todos/board/:boardId - Get todos by board
- POST /api/todos - Create todo
- PUT /api/todos/:id - Update todo
- DELETE /api/todos/:id - Delete todo

## Database Schema

User:
- name, email (unique), password (hashed), timestamps

Board:
- name, description, userId, timestamps

Todo:
- title, description, completed, boardId, userId, timestamps

## How to Use

1. Register with name, email, and password
2. Login with credentials
3. Create boards (Work, Personal, etc)
4. Add todos to boards
5. Mark todos as complete
6. Delete todos or boards as needed
7. Logout when done

## Security Features

- Passwords hashed with bcryptjs
- JWT token authentication
- Protected API routes
- User data isolation
- CORS configured

## Troubleshooting

MongoDB connection error:
- Check connection string in .env
- Verify IP is whitelisted in Atlas
- Ensure database user exists

Cannot connect to backend:
- Check backend is running on port 5000
- Verify frontend .env has correct API URL
- Restart after changing .env files

Module not found:
- Run npm install in respective folders

## What I Learned

- Building REST APIs with Express
- User authentication with JWT
- Database design with MongoDB
- React component architecture
- Connecting frontend to backend
- Managing async operations
- Error handling
- Environment variables

## Academic Integrity

This project was built by me for coursework. I used official documentation for React, Express, and MongoDB. All code implementation is my own work and I can explain every part of the codebase.

