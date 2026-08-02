# LifeOS

LifeOS is an independent full-stack project I built on my own — a productivity web app that combines task management, project tracking, notes, and an AI assistant in one workspace.

## What it does

- **Authentication** — users can sign up and log in securely; passwords are hashed and sessions are handled with JWT.
- **Tasks** — create, edit, complete, delete, and filter tasks by status and priority.
- **Projects** — each project can be broken down into sections with deadlines, and shows a progress bar based on how many sections are completed.
- **Notes** — quick color-coded notes that save automatically.
- **Analytics** — charts built from the user's actual tasks and projects (completed tasks per day, priority breakdown, project progress) — not sample data.
- **AI Assistant** — a chat assistant that answers questions using the user's real tasks and projects as context, instead of giving generic replies.
- **Settings** — update profile info, change password, manage notification preferences, and upload a profile picture.
- **Deadline alerts** — in-app notifications when a project section is overdue or due today.

## How it's built

The frontend and backend are fully separate and communicate over a REST API secured with JWT. Every route on the backend that touches user data checks the token first, so each user only ever sees their own tasks, projects, and notes.

The AI Assistant works by pulling the user's current tasks and projects from the database, summarizing them into context, and sending that along with the user's message to the AI model — so the responses are based on real data instead of being hardcoded.

## Tech Stack

**Frontend:** React, TypeScript, React Router, Axios, Recharts, Lucide Icons

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

**AI:** Groq API (Llama 3.3)

**File storage:** Cloudinary (for profile pictures)

## Project structure

```
LifeOS/
├── frontend/
│   └── src/
│       ├── components/   # layout, common, and landing page components
│       ├── pages/        # auth pages and dashboard pages
│       ├── services/     # API calls (axios)
│       ├── hooks/        # custom hooks
│       └── routes/       # routing + protected route logic
│
└── backend/
    ├── models/           # Mongoose schemas
    ├── controllers/      # route logic
    ├── routes/           # API endpoints
    └── middleware/       # auth check, file upload



```

You'll need a `.env` file in `/backend` with your own MongoDB URI, JWT secret, Groq API key, and Cloudinary credentials.
