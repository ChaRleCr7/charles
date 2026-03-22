const express = require('express');
const mysql = require('mysql2');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Connect to TiDB (We will add the actual details in the next step)
const connection = mysql.createConnection(process.env.DATABASE_URL);

app.post('/check-marks', (req, res) => {
    const { rollNo, email } = req.body;
    
    const sql = 'SELECT * FROM students WHERE roll_number = ? AND gmail = ?';
    connection.query(sql, [rollNo, email], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length > 0) {
            res.json(results[0]);
        } else {
            res.status(404).json({ message: "Invalid Roll Number or Gmail" });
        }
    });
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});