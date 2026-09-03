# Enterprise Helpdesk Ticket System

A full-stack, role-based technical support ticketing system built to manage and track system-wide requests. 

## 🚀 Tech Stack
* **Frontend:** React, Vite, CSS (Warm Luxe/Corporate styling)
* **Backend:** C# .NET 8, Entity Framework Core, SQL Server LocalDB
* **Security:** JWT (JSON Web Tokens) Authentication, BCrypt Password Hashing

## ✨ Key Features
* **Role-Based Access Control (RBAC):** Distinct dashboards and permissions for Admins vs. Standard Users.
* **Secure Authentication:** Encrypted user credentials and state-managed JWT sessions.
* **Ticket Lifecycle Management:** Users can submit and track issues; Admins can globally update ticket statuses (Open, In Progress, Closed).
* **Responsive UI:** Clean, corporate styling with dynamic priority badges.

## 🔑 Demo Credentials
To test the role-based views, use the following test accounts:
* **Admin Account:** `realadmin@test.com` | Password: `YourPassword123!`
* **User Account:** `user1@test.com` | Password: `YourPassword123!`

## 💻 Local Setup Instructions

### 1. Start the Backend
Navigate to the backend directory and run the .NET server:
```bash
cd backend
dotnet restore
dotnet run