# 🎫 Helpdesk Ticket System

A full-stack helpdesk ticket management application built with **ASP.NET Core (C#)** and **React**.

---

## 🛠️ Tech Stack

* **Backend:** C#, ASP.NET Core Web API, Entity Framework Core, SQL Server / SQLite
* **Authentication:** JWT (JSON Web Tokens), ASP.NET Core Identity / Hashed Passwords
* **Frontend:** React (Vite), JavaScript, Fetch API

---

## 🚀 Features

* **Authentication:** User login & token-based session management.
* **Ticket Management:** View existing support tickets with priority and status tags.
* **Ticket Creation:** Submit new helpdesk tickets with automated backend persistence.
* **Protected Routes:** Token-based authentication layer protecting backend endpoints.

---

## ⚙️ Getting Started

### Prerequisites
* [.NET 8.0 SDK / .NET 10.0 SDK](https://dotnet.microsoft.com/download)
* [Node.js (v18+)](https://nodejs.org/)

---

### 1. Backend Setup

```bash
# Navigate to the backend directory
cd backend

# Restore dependencies
dotnet restore

# Apply database migrations
dotnet ef database update

# Run the backend API server (runs on http://localhost:5123)
dotnet run