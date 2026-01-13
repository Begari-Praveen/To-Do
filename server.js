// Main server file for To-Do List application
// This is the entry point for our backend server

const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
app.use(cors()); // Allow frontend to connect to backend
app.use(express.json()); // Parse JSON data from requests
app.use(express.urlencoded({ extended: true })); // Parse form data

// Basic route to test if server is running
app.get('/', (req, res) => {
  res.json({ message: 'To-Do List Backend is running!' });
});

// GET /api/tasks - Get all tasks
app.get('/api/tasks', (req, res) => {
  const query = 'SELECT * FROM tasks ORDER BY created_at DESC';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching tasks:', err);
      res.status(500).json({ error: 'Failed to fetch tasks' });
      return;
    }
    res.json(results);
  });
});

// POST /api/tasks - Create a new task
app.post('/api/tasks', (req, res) => {
  const { title, description } = req.body;
  
  // Basic validation
  if (!title || title.trim() === '') {
    res.status(400).json({ error: 'Title is required' });
    return;
  }
  
  const query = 'INSERT INTO tasks (title, description) VALUES (?, ?)';
  
  db.query(query, [title.trim(), description || ''], (err, results) => {
    if (err) {
      console.error('Error creating task:', err);
      res.status(500).json({ error: 'Failed to create task' });
      return;
    }
    
    // Return the created task
    const newTask = {
      id: results.insertId,
      title: title.trim(),
      description: description || '',
      status: 'pending'
    };
    
    res.status(201).json(newTask);
  });
});

// PUT /api/tasks/:id - Update a task
app.put('/api/tasks/:id', (req, res) => {
  const taskId = req.params.id;
  const { title, description, status } = req.body;
  
  // Basic validation
  if (!title || title.trim() === '') {
    res.status(400).json({ error: 'Title is required' });
    return;
  }
  
  const query = 'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?';
  
  db.query(query, [title.trim(), description || '', status || 'pending', taskId], (err, results) => {
    if (err) {
      console.error('Error updating task:', err);
      res.status(500).json({ error: 'Failed to update task' });
      return;
    }
    
    if (results.affectedRows === 0) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }
    
    res.json({ message: 'Task updated successfully' });
  });
});

// DELETE /api/tasks/:id - Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const taskId = req.params.id;
  
  const query = 'DELETE FROM tasks WHERE id = ?';
  
  db.query(query, [taskId], (err, results) => {
    if (err) {
      console.error('Error deleting task:', err);
      res.status(500).json({ error: 'Failed to delete task' });
      return;
    }
    
    if (results.affectedRows === 0) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }
    
    res.json({ message: 'Task deleted successfully' });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Backend is ready to handle requests!');
});
