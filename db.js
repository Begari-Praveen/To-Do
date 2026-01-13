// Database connection file
// This file handles MySQL database connection for our To-Do app

const mysql = require('mysql2');

// Create connection to MySQL database
// Replace these credentials with your actual MySQL setup
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',           // Change this to your MySQL username
  password: 'PRAVEEN',           // Change this to your MySQL password
  database: 'PROJECT_TODO' // Database name for the project
});

// Connect to database
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL database:', err);
    return;
  }
  console.log('Connected to MySQL database successfully!');
  
  // Create database if it doesn't exist
  connection.query('CREATE DATABASE IF NOT EXISTS PROJECT_TODO', (err) => {
    if (err) {
      console.error('Error creating database:', err);
    } else {
      console.log('Database PROJECT_TODO is ready');
    }
  });
  
  // Use the PROJECT_TODO database
  connection.query('USE PROJECT_TODO', (err) => {
    if (err) {
      console.error('Error selecting database:', err);
    }
  });
  
  // Create tasks table if it doesn't exist
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS tasks (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      status ENUM('pending', 'completed') DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `;
  
  connection.query(createTableQuery, (err) => {
    if (err) {
      console.error('Error creating tasks table:', err);
    } else {
      console.log('Tasks table is ready');
    }
  });
});

module.exports = connection;
