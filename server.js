require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database('./agenda.db');

// Rutas
app.get('/usuarios', (req, res) => {
    db.all('SELECT * FROM usuarios', (err, rows) => {
        if (err) {
            res.status(500).json({ error: 'Error al obtener usuarios' });
        } else {
            res.json(rows);
        }
    });
});

app.get('/contactos', (req, res) => {
    db.all('SELECT * FROM contactos', (err, rows) => {
        if (err) {
            res.status(500).json({ error: 'Error al obtener contactos' });
        } else {
            res.json(rows);
        }
    });
});

app.post('/usuarios', (req, res) => {
    const { nombre, email, password } = req.body;
    db.run('INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)', [nombre, email, password], (err) => {
        if (err) {
            res.status(400).json({ error: 'Error al crear usuario' });
        } else {
            res.json({ message: 'Usuario creado con éxito' });
        }
    });
});

app.post('/contactos', (req, res) => {
    const { nombre, telefono, email, usuario_id } = req.body;
    db.run('INSERT INTO contactos (nombre, telefono, email, usuario_id) VALUES (?, ?, ?, ?)', [nombre, telefono, email, usuario_id], (err) => {
        if (err) {
            res.status(400).json({ error: 'Error al crear contacto' });
        } else {
            res.json({ message: 'Contacto creado con éxito' });
        }
    });
});

app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});
