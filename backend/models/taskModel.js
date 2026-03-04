const db = require('../config/db');

const Task = {
    create: (data, callback) => {
        const sql = `INSERT INTO tasks 
            (title, description, due_date, status, remarks, created_on, last_updated_on, created_by, last_updated_by) 
            VALUES (?, ?, ?, ?, ?, NOW(), NOW(), ?, ?)`;
        db.query(sql, [data.title, data.description, data.due_date, data.status, data.remarks, data.created_by, data.last_updated_by], callback);
    },
    findAll: (callback) => {
        db.query("SELECT * FROM tasks", callback);
    },
    findById: (id, callback) => {
        db.query("SELECT * FROM tasks WHERE id = ?", [id], callback);
    },
    update: (id, data, callback) => {
        const sql = `UPDATE tasks SET title=?, description=?, due_date=?, status=?, remarks=?, last_updated_on=NOW(), last_updated_by=? WHERE id=?`;
        db.query(sql, [data.title, data.description, data.due_date, data.status, data.remarks, data.last_updated_by, id], callback);
    },
    delete: (id, callback) => {
        db.query("DELETE FROM tasks WHERE id=?", [id], callback);
    },
    search: (keyword, callback) => {
        db.query("SELECT * FROM tasks WHERE title LIKE ? OR description LIKE ?", [`%${keyword}%`, `%${keyword}%`], callback);
    }
};

module.exports = Task;
