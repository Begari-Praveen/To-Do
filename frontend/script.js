// To-Do List JavaScript
// This file handles all the frontend functionality for our To-Do app

// API base URL - our backend runs on localhost:3000
const API_BASE_URL = 'http://localhost:3000/api';

// DOM elements
const taskForm = document.getElementById('taskForm');
const tasksList = document.getElementById('tasksList');
const loading = document.getElementById('loading');
const emptyState = document.getElementById('emptyState');
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');

// Initialize the app when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('To-Do app initialized');
    loadTasks(); // Load all tasks when page loads
    
    // Add event listeners
    taskForm.addEventListener('submit', handleAddTask);
    editForm.addEventListener('submit', handleEditTask);
    
    // Close modal when clicking outside or on X
    document.querySelector('.close').addEventListener('click', closeEditModal);
    window.addEventListener('click', function(event) {
        if (event.target === editModal) {
            closeEditModal();
        }
    });
});

// Function to show loading state
function showLoading() {
    loading.style.display = 'block';
    tasksList.style.display = 'none';
    emptyState.style.display = 'none';
}

// Function to hide loading state
function hideLoading() {
    loading.style.display = 'none';
    tasksList.style.display = 'flex';
}

// Function to show success/error messages
function showMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert message at the top of tasks section
    const tasksSection = document.querySelector('.tasks-section');
    tasksSection.insertBefore(messageDiv, tasksSection.querySelector('h2').nextSibling);
    
    // Auto remove message after 3 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 3000);
}

// Function to load all tasks from backend
async function loadTasks() {
    try {
        showLoading();
        console.log('Loading tasks from backend...');
        
        const response = await fetch(`${API_BASE_URL}/tasks`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const tasks = await response.json();
        console.log('Tasks loaded:', tasks);
        
        hideLoading();
        displayTasks(tasks);
        
    } catch (error) {
        console.error('Error loading tasks:', error);
        hideLoading();
        showMessage('Failed to load tasks. Please check if backend is running.', 'error');
        tasksList.innerHTML = '<p style="text-align: center; color: #dc3545;">Unable to connect to server. Please make sure the backend is running on localhost:3000</p>';
    }
}

// Function to display tasks in the UI
function displayTasks(tasks) {
    if (tasks.length === 0) {
        emptyState.style.display = 'block';
        tasksList.style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    tasksList.style.display = 'flex';
    
    // Clear existing tasks
    tasksList.innerHTML = '';
    
    // Create HTML for each task
    tasks.forEach(task => {
        const taskElement = createTaskElement(task);
        tasksList.appendChild(taskElement);
    });
}

// Function to create HTML element for a single task
function createTaskElement(task) {
    const taskDiv = document.createElement('div');
    taskDiv.className = `task-item ${task.status === 'completed' ? 'completed' : ''}`;
    
    // Format the created date
    const createdDate = new Date(task.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    taskDiv.innerHTML = `
        <div class="task-header">
            <h3 class="task-title">${escapeHtml(task.title)}</h3>
            <span class="task-status status-${task.status}">${task.status}</span>
        </div>
        ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
        <div class="task-actions">
            <button class="btn btn-edit" onclick="editTask(${task.id})">Edit</button>
            <button class="btn btn-danger" onclick="deleteTask(${task.id})">Delete</button>
        </div>
        <div class="task-meta">Created: ${createdDate}</div>
    `;
    
    return taskDiv;
}

// Function to escape HTML to prevent XSS attacks
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Function to handle adding a new task
async function handleAddTask(event) {
    event.preventDefault();
    
    const formData = new FormData(taskForm);
    const taskData = {
        title: formData.get('title').trim(),
        description: formData.get('description').trim()
    };
    
    // Basic validation
    if (!taskData.title) {
        showMessage('Please enter a task title!', 'error');
        return;
    }
    
    try {
        console.log('Adding new task:', taskData);
        
        const response = await fetch(`${API_BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const newTask = await response.json();
        console.log('Task added successfully:', newTask);
        
        // Clear the form
        taskForm.reset();
        
        // Show success message
        showMessage('Task added successfully! 🎉');
        
        // Reload tasks to show the new one
        loadTasks();
        
    } catch (error) {
        console.error('Error adding task:', error);
        showMessage('Failed to add task. Please try again.', 'error');
    }
}

// Function to handle editing a task
async function handleEditTask(event) {
    event.preventDefault();
    
    const formData = new FormData(editForm);
    const taskId = document.getElementById('editTaskId').value;
    const taskData = {
        title: formData.get('title').trim(),
        description: formData.get('description').trim(),
        status: formData.get('status')
    };
    
    // Basic validation
    if (!taskData.title) {
        showMessage('Please enter a task title!', 'error');
        return;
    }
    
    try {
        console.log('Updating task:', taskId, taskData);
        
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('Task updated successfully:', result);
        
        // Close modal
        closeEditModal();
        
        // Show success message
        showMessage('Task updated successfully! ✏️');
        
        // Reload tasks to show the updated one
        loadTasks();
        
    } catch (error) {
        console.error('Error updating task:', error);
        showMessage('Failed to update task. Please try again.', 'error');
    }
}

// Function to delete a task
async function deleteTask(taskId) {
    // Confirm deletion
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }
    
    try {
        console.log('Deleting task:', taskId);
        
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('Task deleted successfully:', result);
        
        // Show success message
        showMessage('Task deleted successfully! 🗑️');
        
        // Reload tasks to remove the deleted one
        loadTasks();
        
    } catch (error) {
        console.error('Error deleting task:', error);
        showMessage('Failed to delete task. Please try again.', 'error');
    }
}

// Function to edit a task (opens modal)
async function editTask(taskId) {
    try {
        console.log('Loading task for editing:', taskId);
        
        // Get all tasks to find the one we want to edit
        const response = await fetch(`${API_BASE_URL}/tasks`);
        const tasks = await response.json();
        const task = tasks.find(t => t.id == taskId);
        
        if (!task) {
            showMessage('Task not found!', 'error');
            return;
        }
        
        // Fill the edit form with task data
        document.getElementById('editTaskId').value = task.id;
        document.getElementById('editTitle').value = task.title;
        document.getElementById('editDescription').value = task.description || '';
        document.getElementById('editStatus').value = task.status;
        
        // Show the modal
        editModal.style.display = 'flex';
        
    } catch (error) {
        console.error('Error loading task for editing:', error);
        showMessage('Failed to load task for editing.', 'error');
    }
}

// Function to close the edit modal
function closeEditModal() {
    editModal.style.display = 'none';
    editForm.reset();
}

// Function to format date (helper function)
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}
