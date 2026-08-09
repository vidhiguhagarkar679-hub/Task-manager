# Task Manager Application

A full-stack task management application built with the MERN stack but using MySQL instead of MongoDB. Features user authentication, task CRUD operations, filtering, searching, sorting, and real-time statistics.

## 🌟 Features

### User Authentication
- Secure registration and login with JWT
- Password hashing with bcrypt
- Protected routes and API endpoints
- Session management

### Task Management
- Create, read, update, and delete tasks
- Mark tasks as complete/pending
- Bulk delete completed tasks
- Priority levels: Low, Medium, High
- Due dates with overdue detection

### Advanced Features
- Filter tasks by status (All, Pending, Completed)
- Search by title or description
- Sort by date, priority, or due date
- Real-time task statistics dashboard
- Responsive glass-morphism design

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database (with Sequelize ORM)
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **React Hot Toast** - Notifications
- **React Icons** - Icons
- **Date-fns** - Date manipulation

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Backend Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/task-manager.git
cd task-manager/backend