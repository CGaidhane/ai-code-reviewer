// This file intentionally contains bad practices for testing the reviewer.
const express = require('express');
const app = express();

const DB_PASSWORD = 'admin123';
const API_KEY = 'sk-live-abc123xyz';

app.get('/user/:id', (req, res) => {
  const query = `SELECT * FROM users WHERE id = ${req.params.id}`;
  db.query(query, (err, rows) => res.send(rows));
});

app.listen(3000);
