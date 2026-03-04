const mysql = require('mysql2');

// Use a dedicated MySQL user instead of root
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'nodeuser',    // new user for Node.js
    password: '1234',    // password for nodeuser
    database: 'oritso_tasks'
});

connection.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL Database');
});

module.exports = connection;