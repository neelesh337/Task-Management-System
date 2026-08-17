# Pyramid — Task & Project Management System

A full-stack task and project management application built with **Next.js 14** (frontend) and **NestJS** (backend), featuring a clean Kanban board UI, drag-and-drop task management, and customizable theming.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Overview](#-api-overview)
- [Database Schema](#-database-schema)
- [Screenshots](#-screenshots)

---

## ✨ Features

- **Kanban Board** — Drag-and-drop tasks across columns (To Do, Doing, Completed, On Hold)
- **List View** — Alternative table-style task listing with sortable columns
- **Task Management** — Create, edit, delete tasks with priorities, labels, members, and due dates
- **Subtasks** — Break down tasks into subtasks with individual status tracking
- **Comments & Activity Log** — Add comments and track task history automatically
- **Projects** — Organize tasks into projects with priority and lead assignment
- **Quick Search** — Fuzzy search across tasks and projects with keyboard shortcut (⌘K)
- **Theming** — Light/Dark mode with 6 accent color themes (Amber, Blue, Pink, Rose, Emerald, Black)
- **User Profiles** — Editable user settings with avatar and role support
- **Guest Login** — Quick entry without registration
- **Responsive Layout** — Collapsible sidebar, smooth transitions, mobile-friendly

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, TypeScript, Tailwind CSS |
| **UI Components** | Lucide React icons, custom component library |
| **Backend** | NestJS 10, TypeScript, Prisma ORM |
| **Database** | SQLite (via Prisma) |
| **State Management** | React Context (Auth + Theme) |

---

## 📁 Project Structure

```
├── backend/                   # NestJS API server
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   ├── seed.ts            # Seed data script
│   │   └── dev.db             # SQLite database file
│   └── src/
│       ├── auth/              # Authentication (guest + google placeholder)
│       ├── users/             # User profile management
│       ├── projects/          # Project CRUD
│       ├── tasks/             # Task CRUD + subtasks, comments, activities
│       ├── prisma/            # Prisma service & module
│       ├── app.module.ts      # Root module
│       └── main.ts            # Bootstrap & CORS config
│
├── frontend/                  # Next.js app
│   └── src/
│       ├── app/               # Next.js App Router pages
│       │   ├── page.tsx       # Home (redirect logic)
│       │   ├── login/         # Login page
│       │   ├── tasks/         # Task board & list view
│       │   ├── projects/      # Project management
│       │   └── settings/      # User settings
│       ├── components/        # Reusable UI components
│       │   ├── layout/        # Sidebar, Header
│       │   ├── tasks/         # TaskBoard, TaskList, TaskCard, TaskDetailModal
│       │   ├── projects/      # ProjectsView
│       │   └── common/        # SearchModal, PriorityBadge
│       ├── context/           # AuthContext, ThemeContext
│       └── lib/               # API client (fetch wrapper)
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** or **yarn**
- No external database needed — SQLite is used out of the box

### Backend Setup

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Push the schema to SQLite database
npx prisma db push

# (Optional) Seed the database with sample data
npx ts-node prisma/seed.ts

# Start the backend server
npm run start:dev
```

The API will be available at **http://localhost:4000/api**

### Frontend Setup

```bash
# Open a new terminal and navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**

---

## 📡 API Overview

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/guest` | Guest login (returns access token) |
| `GET` | `/api/auth/me` | Get current user |

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | List tasks (supports `?projectId` and `?search` query params) |
| `GET` | `/api/tasks/:id` | Get task with subtasks, comments, and activities |
| `POST` | `/api/tasks` | Create a new task |
| `PATCH` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `POST` | `/api/tasks/:id/subtasks` | Add a subtask |
| `PATCH` | `/api/tasks/subtasks/:subtaskId` | Update a subtask |
| `DELETE` | `/api/tasks/subtasks/:subtaskId` | Delete a subtask |
| `POST` | `/api/tasks/:id/comments` | Add a comment |

### Projects

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects` | List all projects |
| `GET` | `/api/projects/:id` | Get project with tasks |
| `POST` | `/api/projects` | Create a new project |
| `PATCH` | `/api/projects/:id` | Update a project |
| `DELETE` | `/api/projects/:id` | Delete a project |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/users/profile` | Get user profile |
| `PATCH` | `/api/users/profile` | Update user profile |

---

## 🗃 Database Schema

The application uses the following data models:

- **User** — Email, name, title, avatar, role
- **Workspace** — Name, slug, owner
- **Project** — Name, description, priority, lead, due date, status
- **Task** — Title, description, priority, status, due date, reporter, labels, members
- **Subtask** — Title, priority, due date, status, assignee
- **TaskLabel** — Labels for categorizing tasks
- **TaskMember** — Team members assigned to a task
- **Comment** — User comments on tasks
- **TaskActivity** — Automatic activity log for task changes

---

## 📸 Screenshots

> *Coming soon — contributions welcome!*

---

## 📄 License

This project is for educational purposes. See the repository for details.

---

**Built with ❤️ using Next.js + NestJS**
