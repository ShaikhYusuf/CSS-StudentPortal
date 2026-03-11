# Student Portal (React + Vite)

A modern, responsive Student Portal built with React and Vite. It features a dual-role system (Student and Admin) with a seamless, premium UI.

## Features

### Student Portal
- **Dashboard**: View key metrics and recent notices.
- **Academics**: Access Courses, Assignments, Attendance, Marks, and Timetable.
- **Feedback Module**: Submit categorized feedback, rate experiences (Star Rating), and track the real-time status (Pending, Reviewed, Resolved) of all submissions.
- **Profile**: View personal student details.

### Admin Module
- **Admin Dashboard**: View platform-wide statistics, interactive charts (Students by Department, Fee Collection), and a recent activity feed.
- **User Management**: A full CRUD interface for managing portal users, complete with search, role filters, and real-time updates.
- **Feedback Reviews**: Manage and update the status of all student-submitted feedback.

## Tech Stack
- **Frontend**: React 18, React Router v6
- **Build Tool**: Vite
- **Styling**: Pure CSS with Earth-tone design system, CSS Variables, responsive grid/flexbox layouts.
- **Data Persistence**: A custom Vite Dev Server plugin (`/api/save`) enables real persistence by writing directly to JSON files (`public/data/*.json`). No separate backend is required.

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   The application will run on `http://localhost:4200/`.

3. **Build for Production:**
   ```bash
   npm run build
   ```
   The compiled output will be available in the `dist/` directory.

## Default Credentials

| Role    | Username  | Password    |
|---------|-----------|-------------|
| Admin   | `admin`   | `password123` |
| Student | `student` | `password123` |

*(Note: Use User Management in the Admin Panel to add new credentials.)*

## Data Management
All user data, courses, assignments, and feedback are stored as JSON files inside the `public/data/` directory.

The custom Vite plugin dynamically intercepts POST requests to `/api/save` and writes them back to the disk, meaning actions like creating users or submitting feedback persist across browser reloads and server restarts.
