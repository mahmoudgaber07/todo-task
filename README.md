# 🗂️ Kanban Task Board

A **Kanban-style To-Do List Dashboard** built using **React + TypeScript**, powered by **Redux Toolkit** for global state management and **TanStack React Query v5** for data synchronization with a mock REST API (`json-server`).

---

## 🚀 Features

- 🪶 **4 Kanban Columns** — Backlog, In Progress, Review, Done  
- 🧩 **CRUD Operations** — Create, Update, and Delete tasks  
- 🖱️ **Drag & Drop** — Smooth task movement between columns using `@hello-pangea/dnd`  
- 🔍 **Search** — Filter tasks by title  
- ⚡ **Optimistic UI** — Instant updates using TanStack Query  
- 💾 **Mock API** — Powered by `json-server`

---

## 🏗️ Project Structure

src/
│
├── api/
│ └── axiosInstance.ts # Configured Axios instance for API requests
│
├── assets/
│ └── images/ # Static image assets
│
├── components/
│ ├── Board.tsx # Main Kanban board layout with 4 columns
│ ├── TaskCard.tsx # Displays individual task details
│ ├── TaskColumn.tsx # Handles each column & drag/drop zone
│ └── TaskModal.tsx # Modal form for creating/updating tasks
│
├── hooks/
│ └── useTask.tsx # React Query hooks for fetching/mutating tasks
│
├── redux/
│ ├── searchSlice.tsx # Redux slice for managing search input
│ ├── taskSlice.tsx # Redux slice for modal state & current task
│ └── store.tsx # Root Redux store configuration
│
├── types/
│ └── taskTypes.ts # TypeScript interfaces for Task objects
│
└── App.tsx # App entry point

## ⚙️ Tech Stack

| Layer              | Technology                     |
|--------------------|---------------------------------|
| **Frontend**       | React 19 + TypeScript           |
| **State Management** | Redux Toolkit                 |
| **Data Fetching**  | TanStack React Query (v5)       |
| **UI Components**  | Bootstrap 5                     |
| **Drag & Drop**    | @hello-pangea/dnd               |
| **API**            | json-server (mocked locally)    |

## 📡 API Setup

Create a file named `db.json` in your project root:

```json
{
  "tasks": []
}