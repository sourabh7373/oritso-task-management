const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Show all tasks
router.get('/', taskController.getTasks);

// Add Task
router.get('/task/add', taskController.addTaskPage);
router.post('/task/add', taskController.addTask);

// Edit Task
router.get('/task/edit/:id', taskController.editTaskPage);
router.post('/task/update/:id', taskController.updateTask);

// Delete Task
router.get('/task/delete/:id', taskController.deleteTask);

module.exports = router;