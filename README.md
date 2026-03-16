# Student Productivity To-Do List

This project is a modern web application for students to manage tasks with categories, streaks, and a progress dashboard. It features a React frontend with glassmorphism design and animations, and a Node.js backend using Redis for storage.

## Structure

- `backend/` - Express API with Redis integration
- `frontend/` - React application

## Getting Started

### Backend

```bash
cd backend
npm install
npm run dev
```

Ensure Redis is running locally (e.g., `redis-server`).

### Frontend

```bash
cd frontend
npm install
npm start
```

The React app will run at `http://localhost:3000`. The backend listens on port 4000.

## Features

- Task categories: Study, Assignment, Personal
- Tasks now support due dates, priorities, editing and deletion
- Dark mode toggle for late-night coding sessions
- Animated glassmorphism UI (blue/teal) with Framer Motion
- Streak counter with daily reset logic and progress dashboard
- Motivational quote generator with a refresh button
- Color‑coded categories and priorities for a playful, informative look

## Notes

Redis stores tasks and a global streak counter. Feel free to extend with user auth, persistent streak logic, or a more advanced dashboard.
