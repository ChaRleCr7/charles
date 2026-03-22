const express = require('express');
const mysql = require('mysql2');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Using your 5 specific .env variables
const connection = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
    }
});

app.post('/check-marks', (req, res) => {
    const { rollNo, email } = req.body;
    const sql = 'SELECT * FROM students WHERE roll_number = ? AND gmail = ?';
    
    connection.query(sql, [rollNo, email], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length > 0) {
            res.json(results[0]);
        } else {
            res.status(404).json({ message: "Not found or Gmail mismatch" });
        }
    });
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});