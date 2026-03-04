const connection = require('../config/db');

// Show all tasks
exports.getTasks = (req, res) => {
    connection.query('SELECT * FROM tasks', (err, results) => {
        if (err) throw err;
        res.render('index', { tasks: results });
    });
};

// Show Add Task page
exports.addTaskPage = (req, res) => {
    res.render('addTask'); // empty form for new task
};

// Handle Add Task form submission
exports.addTask = (req, res) => {
    const { title, description, due_date, status, remarks } = req.body;
    const created_by = 'Admin'; // replace with logged-in user if available

    const sql = `INSERT INTO tasks 
        (title, description, due_date, status, remarks, created_by, last_updated_by) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`;

    connection.query(sql, [title, description, due_date, status, remarks, created_by, created_by], (err, result) => {
        if (err) throw err;
        res.redirect('/');
    });
};

// Show Edit Task page
exports.editTaskPage = (req, res) => {
    const taskId = req.params.id;

    connection.query('SELECT * FROM tasks WHERE id = ?', [taskId], (err, results) => {
        if (err) throw err;

        if (results.length > 0) {
            res.render('editTask', { task: results[0] });
        } else {
            res.send('Task not found');
        }
    });
};

// Handle Update Task
exports.updateTask = (req, res) => {
    const taskId = req.params.id;
    const { title, description, due_date, status, remarks } = req.body;
    const last_updated_by = 'Admin'; // replace with logged-in user if available

    const sql = `UPDATE tasks SET title=?, description=?, due_date=?, status=?, remarks=?, last_updated_by=? WHERE id=?`;

    connection.query(sql, [title, description, due_date, status, remarks, last_updated_by, taskId], (err, result) => {
        if (err) throw err;
        res.redirect('/');
    });
};

// Handle Delete Task
exports.deleteTask = (req, res) => {
    const taskId = req.params.id;

    connection.query('DELETE FROM tasks WHERE id=?', [taskId], (err, result) => {
        if (err) throw err;
        res.redirect('/');
    });
};