# Intern Progress Management System

A full-stack application for managing intern tasks, progress, and profiles.

## Features

- **Authentication**: JWT-based login and registration.
- **Role-Based Access**:
  - **Admin**: Approve new interns, assign tasks, view progress, delete users/tasks.
  - **Intern**: View assigned tasks, update task status (Pending, In Progress, Completed).
- **Approval Workflow**: New interns require admin approval before logging in.
- **Profile Management**: Users can update their name, email, and password.
- **Task Management**: Create, assign, update, and delete tasks.

## Tech Stack

- **Frontend**: React (Create React App), Context API, Axios.
- **Backend**: Node.js, Express, MongoDB (Mongoose), BCrypt, JWT.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas Account (or local MongoDB)

## Installation

1.  **Clone/Download** the repository.
2.  **Install Dependencies** (from the root directory):
    ```bash
    npm install
    npm run install-all
    ```
    *(This script installs dependencies for both backend and frontend)*

## Configuration

### 1. Backend (`backend/.env`)
Create or update `backend/.env` with the following:
```env
MONGO_URI=mongodb://<your_connection_string>
PORT=5001
JWT_SECRET=your_super_secret_key_123
```
*Note: Use the Standard Connection String (starting with `mongodb://`) if you encounter connection issues.*

### 2. Frontend (`frontend/.env`)
Create or update `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5001
```

## Database Seeding

To populate the database with an initial Admin and Intern user:
```bash
npm run seed
```

## Running the Application

You need to run both the specific backend and frontend servers.

1.  **Start Backend**:
    ```bash
    npm run dev
    ```
    *Runs on http://localhost:5001*

2.  **Start Frontend** (in a new terminal):
    ```bash
    npm start
    ```
    *Runs on http://localhost:3000*

## Default Credentials

If you ran the seed script, use these to log in:

- **Admin**:
  - Email: `admin@example.com`
  - Password: `admin123`

- **Intern**:
  - Email: `intern@example.com`
  - Password: `intern123`

## Usage Guide

1.  **Sign Up**: Go to the Login page and click "Sign Up" to create a new Intern account.
2.  **Approval**: Login as Admin to approve the new Intern under "Pending Approvals".
3.  **Tasks**: Admin assigns tasks; Intern accounts see them and update status.
