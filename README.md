Task Management Application

This is a Task Management web application built using Node.js, Express, MySQL, and EJS templates. It allows users to Create, Read, Update, Delete, and Search tasks and follows the MVC architecture. The application supports adding new tasks, editing existing tasks, deleting tasks, viewing all tasks, tracking creation and update timestamps, and tracking who created and updated tasks.

The backend is built with Node.js and Express, the frontend uses EJS templates for server-side rendering, and the database is MySQL using the mysql2 library. The project uses Nodemon for development and is typically managed in VS Code.

The database used is oritso_tasks with a table tasks having the following columns: id (INT, PK, AI) for unique task ID, title (VARCHAR(255)) for task title, description (TEXT) for task description, due_date (DATE) for task due date, status (ENUM) with values Pending / In Progress / Completed, remarks (TEXT) for additional notes, created_on (TIMESTAMP) for creation time, last_updated_on (TIMESTAMP) for last update time, created_by (VARCHAR(255)) for the user who created the task, and last_updated_by (VARCHAR(255)) for the user who last updated the task.

Features

Add new tasks

Edit existing tasks

Delete tasks

View all tasks

Track creation and update timestamps

Track who created and updated tasks

Follows MVC pattern

Technologies Used

Backend: Node.js, Express

Frontend: EJS templates (server-side rendering)

Database: MySQL

Database Library: mysql2

Tools: Nodemon, VS Code

Database Design

Database: oritso_tasks
Table: tasks

Column	Type	Description
id	INT (PK, AI)	Unique ID for each task
title	VARCHAR(255)	Task title
description	TEXT	Task description
due_date	DATE	Task due date
status	ENUM	Pending / In Progress / Completed
remarks	TEXT	Additional notes
created_on	TIMESTAMP	Record creation timestamp
last_updated_on	TIMESTAMP	Last update timestamp
created_by	VARCHAR(255)	User who created the task
last_updated_by	VARCHAR(255)	User who last updated the task
Setup & Installation

Clone the repository:
git clone https://github.com/sourabh7373/oritso-task-management

Install dependencies:
cd oritso-task-management/backend
npm install

Configure MySQL:

Create the database:
CREATE DATABASE oritso_tasks;

Create the tasks table using the schema above.

Update backend/config/db.js with your MySQL username and password:

const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'your_mysql_user',        // replace with your MySQL username
    password: 'your_mysql_password', // replace with your MySQL password
    database: 'oritso_tasks'
});

connection.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL Database');
});

module.exports = connection;

Start the server:
npm run dev

Open the application in your browser:
http://localhost:3000

Usage

Click “Add New Task” to create a task.

Use Edit or Delete buttons to modify or remove tasks.

Tasks are stored in the MySQL database and displayed on the main page.

The application tracks creation and update timestamps automatically and keeps record of the user who created or updated each task.

MVC Architecture Overview

Models: Define the structure of the tasks table and interact with MySQL.

Views: EJS templates render frontend pages for listing, adding, editing, and deleting tasks.

Controllers: Handle logic for CRUD operations and communicate between Models and Views.

Routes: Define URL endpoints for all actions (add, edit, update, delete, list tasks).

Notes

The application is designed for demonstration and learning purposes.

You can expand it by adding authentication, user roles, or more advanced search and filtering.

Repository

https://github.com/sourabh7373/oritso-task-management
