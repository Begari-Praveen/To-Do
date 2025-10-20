# To-Do List Website - B.Tech Project

A full-stack web application for managing daily tasks, built as a college project for B.Tech Computer Science students.

## Project Description

This is a simple yet functional To-Do List website that demonstrates full-stack web development skills. The application allows users to create, read, update, and delete tasks with a clean and responsive user interface. Built using HTML, CSS, JavaScript for the frontend and Node.js, Express.js, and MySQL for the backend, this project showcases practical web development knowledge suitable for academic submission.

## Features

- ✅ Add new tasks with title and description
- 📋 View all tasks in an organized list
- ✏️ Edit existing tasks (title, description, status)
- 🗑️ Delete tasks with confirmation
- 📱 Responsive design for mobile and desktop
- 🎯 Task status management (Pending/Completed)
- 💬 User-friendly alert messages
- 🔄 Real-time updates

## Technology Stack

### Frontend
- HTML5
- CSS3 (with responsive design)
- Vanilla JavaScript
- Fetch API for backend communication

### Backend
- Node.js
- Express.js
- MySQL Database
- CORS for cross-origin requests

## Project Structure

```
To-Do/
├── frontend/
│   ├── index.html      # Main HTML file
│   ├── style.css       # CSS styles
│   └── script.js       # JavaScript functionality
├── backend/
│   ├── server.js       # Express server
│   ├── db.js          # Database connection
│   └── package.json   # Backend dependencies
└── README.md          # Project documentation
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- Web browser

### Database Setup

1. **Install MySQL Server**
   - Download and install MySQL from [mysql.com](https://dev.mysql.com/downloads/mysql/)
   - Remember your MySQL username and password

2. **Configure Database Connection**
   - Open `backend/db.js`
   - Update the database credentials:
   ```javascript
   const connection = mysql.createConnection({
     host: 'localhost',
     user: 'your_mysql_username',    // Change this
     password: 'your_mysql_password', // Change this
     database: 'todo_db'
   });
   ```

3. **Create Database**
   - The application will automatically create the `todo_db` database and `tasks` table when you first run the backend

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server**
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Verify backend is running**
   - Open browser and go to `http://localhost:3000`
   - You should see: "To-Do List Backend is running!"

### Frontend Setup

1. **Open the frontend**
   - Navigate to `frontend/` directory
   - Open `index.html` in your web browser
   - Or use a local server (recommended):
   ```bash
   # Using Python (if installed)
   python -m http.server 8080
   
   # Using Node.js http-server (install globally first)
   npx http-server frontend -p 8080
   ```

2. **Access the application**
   - Open browser and go to `http://localhost:8080` (or the port you chose)

## How to Use

1. **Add a Task**
   - Enter task title (required)
   - Add description (optional)
   - Click "Add Task" button

2. **View Tasks**
   - All tasks are displayed in the main area
   - Tasks show title, description, status, and creation date

3. **Edit a Task**
   - Click "Edit" button on any task
   - Modify title, description, or status
   - Click "Update Task" to save changes

4. **Delete a Task**
   - Click "Delete" button on any task
   - Confirm deletion in the popup

5. **Change Task Status**
   - Edit a task and change status to "Completed" or "Pending"
   - Completed tasks appear with strikethrough text

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Database Schema

The `tasks` table has the following structure:

```sql
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('pending', 'completed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Troubleshooting

### Common Issues

1. **Backend won't start**
   - Check if Node.js is installed: `node --version`
   - Verify MySQL is running
   - Check database credentials in `db.js`

2. **Database connection error**
   - Ensure MySQL server is running
   - Verify username and password in `db.js`
   - Check if MySQL service is started

3. **Frontend can't connect to backend**
   - Make sure backend is running on `localhost:3000`
   - Check browser console for CORS errors
   - Verify API_BASE_URL in `script.js`

4. **Tasks not loading**
   - Check browser developer tools console for errors
   - Verify backend server is responding at `http://localhost:3000/api/tasks`

## Development Notes

- This project uses vanilla JavaScript (no frameworks) for educational purposes
- The code includes comments explaining the logic for learning
- Error handling is implemented for better user experience
- The design is responsive and works on mobile devices

## Future Enhancements

- User authentication and multiple user support
- Task categories and tags
- Due dates and reminders
- Task search and filtering
- Data export functionality

## Author

B.Tech Computer Science Student  
Academic Project - Full Stack Web Development

---

**Note**: This project is designed for educational purposes and demonstrates fundamental web development concepts suitable for college-level coursework.
