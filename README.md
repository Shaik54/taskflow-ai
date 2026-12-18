# TaskFlow AI

A full-stack task management application with JWT authentication, MongoDB Atlas persistence, and AI-powered task breakdown using the Gemini API.

## Project Overview

TaskFlow AI helps users organize, prioritize, and track tasks efficiently. It supports task CRUD operations, dashboard statistics, filters, and AI-assisted generation of task descriptions and actionable subtasks.

## Live Demo

- **Frontend (Vercel):** https://taskflow-ai-chi-three.vercel.app
- **Backend API (Render):** https://taskflow-ai-5fko.onrender.com

> *Note: The backend is hosted on Render's free tier, so the very first login or request after 15 minutes of inactivity may take ~50 seconds to wake up.*

## Screenshots

### Login & Registration
![Login Page](login.png)

### Dashboard & Task Filters
![Dashboard](Dashboard.png)

### AI Task Breakdown
![AI Assist](AI-assist.png)

## Features

- **Authentication:** Secure registration and login using bcryptjs and JWT (7-day sessions).
- **Task Management:** Create, view, update, delete, and filter tasks.
- **Task Organization:** Manage categories, priorities, statuses, due dates, and subtasks.
- **AI Task Breakdown:** Generate task descriptions and subtasks using Gemini API.
- **Fallback Support:** Local task breakdown when the AI API is unavailable.
- **Dashboard:** Track task progress through statistics and filters.

## Tech Stack

- Frontend: React, Vite, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB Atlas, Mongoose
- Authentication: JWT, bcryptjs
- AI Integration: Google Gemini API
- Tools: Git, GitHub, VS Code, npm

## Project Structure

```text
Task_manager/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   └── server.js
├── taskflow-ai/
│   └── src/
├── .gitignore
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js v18+
- npm
- MongoDB Atlas account
- Gemini API key (optional)

### 1. Clone Repository

```bash
git clone https://github.com/Shaik54/taskflow-ai.git
cd taskflow-ai
```

### 2. Configure Environment Variables

**backend/.env**

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

**taskflow-ai/.env**

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Backend

```bash
cd backend
npm install
npm run dev
```

### 4. Run Frontend

Open another terminal:

```bash
cd taskflow-ai
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Database Schema

### User Collection

| Field | Type | Description |
|---|---|---|
| name | String | User name |
| email | String | Unique email |
| password | String | Hashed password |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Update timestamp |

### Task Collection

| Field | Type | Description |
|---|---|---|
| user | ObjectId | Reference to User |
| title | String | Task title |
| description | String | Task description |
| category | String | Task category |
| priority | String | Task priority |
| status | String | Task status |
| dueDate | Date | Task deadline |
| subtasks | Array | Task subtasks |

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/tasks` | Fetch user tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| POST | `/api/ai/breakdown` | Generate AI task breakdown |

Protected APIs require a valid JWT Bearer token.

## Architecture & Technical Decisions

- React frontend communicates with the Express backend through REST APIs.
- MongoDB Atlas stores users and tasks using Mongoose.
- JWT middleware protects routes and restricts tasks to authenticated users.
- bcryptjs securely hashes passwords.
- Gemini API generates task descriptions and subtasks.
- A local fallback ensures AI functionality remains available during API failures.
- Environment variables protect sensitive credentials.

## AI Tools & External APIs

- **Google Gemini API:** AI-powered task description and subtask generation.
- **MongoDB Atlas:** Cloud database for persistent storage.
- **Gemini AI Assistant:** Development guidance, debugging, and documentation support.

## Author

**Shaik Moin**

GitHub: [Shaik54](https://github.com/Shaik54)

