const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

// Підключення до MySQL
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123qwe',
    database: 'kursant_db'
});

connection.connect(err => {
    if (err) throw err;
    console.log('Connected to MySQL');
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Вивід головної сторінки
app.get('/', (req, res) => {
    connection.query('SELECT * FROM kursants', (err, results) => {
        if (err) throw err;
        res.sendFile(path.join(__dirname, 'views', 'index.html'));
    });
});

// API для отримання курсантів (AJAX)
app.get('/api/kursants', (req, res) => {
    connection.query('SELECT * FROM kursants', (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// Додавання курсанта
app.post('/add', (req, res) => {
    const { name, age, military_rank } = req.body;
    connection.query(
        'INSERT INTO kursants (name, age, military_rank, created_at) VALUES (?, ?, ?, NOW())',
        [name, age, military_rank],
        err => {
            if (err) return res.status(500).send('Error');
            res.redirect('/');
        }
    );
});

// Редагування курсанта
app.post('/edit/:id', (req, res) => {
    const { name, age, military_rank } = req.body;
    const { id } = req.params;
    connection.query(
        'UPDATE kursants SET name = ?, age = ?, military_rank = ? WHERE id = ?',
        [name, age, military_rank, id],
        err => {
            if (err) return res.status(500).send('Error');
            res.redirect('/');
        }
    );
});

// Видалення курсанта
app.post('/delete/:id', (req, res) => {
    const { id } = req.params;
    connection.query('DELETE FROM kursants WHERE id = ?', [id], err => {
        if (err) return res.status(500).send('Error');
        res.redirect('/');
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});