const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Get all tasks
app.get('/tasks', (req, res) => {
    db.all('SELECT * FROM tasks', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Add a new task
app.post('/tasks', (req, res) => {
    const { name } = req.body;
    db.run('INSERT INTO tasks(name) VALUES(?)', [name], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, name });
    });
});
// Edit a task
app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    db.run('UPDATE tasks SET name = ? WHERE id = ?', [name, id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Task updated!" });
    });
});

// Delete a task
app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
    db.run('DELETE FROM tasks WHERE id = ?', [id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Task deleted!" });
    });
});

// Complete task
app.put('/tasks/:id/toggle', (req, res) => {
    const { id } = req.params;
    db.run('UPDATE tasks SET completed = NOT completed WHERE id = ?', [id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Task completion toggled!" });
    });
});


app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));